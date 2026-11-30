// Shared queries, mutations and small controls of the user-management view.
// Rules mirror the backend (assert_can_manage).
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { KeyRound } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	apiKeysQueryOptions,
	invitationsQueryOptions,
	revokeInvitation,
	revokeUserApiKey,
	updateManagedUser,
	usersQueryOptions,
} from "@/features/access/api";
import { parseApiError } from "@/features/access/lib/parse-error";
import { ROLE_LABELS } from "@/features/access/lib/roles";
import type { AccessUser, Role, UserApiKey } from "@/features/access/types";
import { ResetPasswordDialog } from "../components/reset-password-dialog";

export interface VariantProps {
	me: AccessUser;
}

// Mirror of the backend rule (assert_can_manage).
export function canManage(me: AccessUser, target: AccessUser) {
	if (me.id === target.id || target.role === "owner") return false;
	return me.role === "owner" || target.role === "member";
}

export function formatDate(iso: string | null) {
	if (!iso) return "";
	return new Date(iso).toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	});
}

export function useUserAdmin(me: AccessUser) {
	const queryClient = useQueryClient();
	const users = useQuery(usersQueryOptions);
	const isOwner = me.role === "owner";
	const apiKeys = useQuery({ ...apiKeysQueryOptions, enabled: isOwner });
	const apiKeyByUser = useMemo(
		() => new Map((apiKeys.data?.items ?? []).map((k) => [k.userId, k])),
		[apiKeys.data],
	);
	const [search, setSearch] = useState("");
	const [direction, setDirection] = useState<"asc" | "desc">("asc");

	// Same as production: filter by username, sort alphabetically, current user
	// first whatever the direction is.
	const rows = useMemo(() => {
		const term = search.trim().toLowerCase();
		const matching = (users.data?.items ?? []).filter((u) =>
			u.username.toLowerCase().includes(term),
		);
		const sign = direction === "asc" ? 1 : -1;
		const others = matching
			.filter((u) => u.id !== me.id)
			.sort(
				(a, b) =>
					sign *
					a.username.localeCompare(b.username, undefined, {
						sensitivity: "base",
					}),
			);
		return [...matching.filter((u) => u.id === me.id), ...others];
	}, [users.data, search, direction, me.id]);

	const mutation = useMutation({
		mutationFn: ({
			id,
			...payload
		}: {
			id: string;
			isActive?: boolean;
			role?: Role;
		}) => updateManagedUser(id, payload),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: usersQueryOptions.queryKey });
			toast.success("User updated");
		},
		onError: (error) => {
			toast.error(parseApiError(error, "Could not update the user"));
		},
	});

	return {
		users,
		rows,
		isOwner,
		apiKeyByUser,
		search,
		setSearch,
		direction,
		toggleDirection: () => setDirection((d) => (d === "asc" ? "desc" : "asc")),
		mutation,
	};
}

export type UserAdmin = ReturnType<typeof useUserAdmin>;

export function useInvitationAdmin() {
	const queryClient = useQueryClient();
	const invitations = useQuery(invitationsQueryOptions);
	const revoke = useMutation({
		mutationFn: revokeInvitation,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: invitationsQueryOptions.queryKey,
			});
			toast.success("Invitation revoked");
		},
		onError: (error) => {
			toast.error(parseApiError(error, "Could not revoke the invitation"));
		},
	});
	return { invitations, items: invitations.data?.items ?? [], revoke };
}

export type InvitationAdmin = ReturnType<typeof useInvitationAdmin>;

export function StatusBadge({ active }: { active: boolean }) {
	return active ? (
		<Badge variant="outline" className="gap-1.5 text-green-500">
			<span className="size-1.5 rounded-full bg-green-500" aria-hidden />
			Active
		</Badge>
	) : (
		<Badge variant="outline" className="gap-1.5 text-destructive">
			<span className="size-1.5 rounded-full bg-destructive" aria-hidden />
			Disabled
		</Badge>
	);
}

// The owner can change the role of admins and members; everybody else just
// sees the label.
export function RoleControl({
	user,
	admin,
	me,
	className,
}: {
	user: AccessUser;
	admin: UserAdmin;
	me: AccessUser;
	className?: string;
}) {
	if (canManage(me, user) && me.role === "owner") {
		return (
			<Select
				value={user.role}
				onValueChange={(role) =>
					admin.mutation.mutate({ id: user.id, role: role as Role })
				}
				disabled={admin.mutation.isPending}
			>
				<SelectTrigger className={className ?? "w-40"} aria-label="Role">
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					<SelectItem value="member">Member</SelectItem>
					<SelectItem value="admin">Administrator</SelectItem>
				</SelectContent>
			</Select>
		);
	}
	return (
		<span className="text-sm font-medium">
			{ROLE_LABELS[user.role] ?? user.role}
		</span>
	);
}

export function ActiveToggle({
	user,
	admin,
	className,
}: {
	user: AccessUser;
	admin: UserAdmin;
	className?: string;
}) {
	return (
		<Button
			variant="outline"
			className={className}
			disabled={admin.mutation.isPending}
			onClick={() =>
				admin.mutation.mutate({ id: user.id, isActive: !user.isActive })
			}
		>
			{user.isActive ? "Disable" : "Enable"}
		</Button>
	);
}

export function ResetPassword({ user }: { user: AccessUser }) {
	return <ResetPasswordDialog user={user} />;
}

export function ApiKeyControl({
	apiKey,
	align = "start",
}: {
	apiKey: UserApiKey | undefined;
	align?: "start" | "center";
}) {
	const queryClient = useQueryClient();

	if (!apiKey) {
		return <span className="text-sm text-muted-foreground">No API key</span>;
	}

	const revoke = () =>
		revokeUserApiKey(apiKey.userId)
			.then(() => {
				queryClient.invalidateQueries({ queryKey: ["api-keys"] });
				toast.success("API key revoked");
			})
			.catch((error) => {
				toast.error(parseApiError(error, "Could not revoke the API key"));
			});

	return (
		<div
			className={`flex min-w-0 items-center gap-1 ${align === "center" ? "md:justify-center" : ""}`}
		>
			<div className="flex min-w-0 flex-col">
				<code className="truncate text-xs font-medium">{apiKey.prefix}…</code>
				<span className="text-xs text-muted-foreground">
					{apiKey.lastUsedAt
						? `Used ${formatDate(apiKey.lastUsedAt)}`
						: "Never used"}
				</span>
			</div>
			<ConfirmDialog
				trigger={
					<Button
						variant="ghost"
						size="icon"
						aria-label={`Revoke API key of ${apiKey.username}`}
					>
						<KeyRound className="text-destructive" />
					</Button>
				}
				title="Revoke API key?"
				description={`${apiKey.username}'s key stops working right away. They can generate a new one from their profile.`}
				confirmLabel="Revoke"
				destructive
				onConfirm={revoke}
			/>
		</div>
	);
}

export function YouTag() {
	return (
		<span className="ml-1.5 text-xs font-normal text-muted-foreground">
			(you)
		</span>
	);
}
