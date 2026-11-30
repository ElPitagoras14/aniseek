// Ledger layout: one compact table per tab; header, tabs and contextual
// actions share a single bar; rows carry labelled fields on mobile.
import { ArrowDown, ArrowUp, Search, Trash2 } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ROLE_LABELS } from "@/features/access/lib/roles";
import {
	ActiveToggle,
	ApiKeyControl,
	canManage,
	formatDate,
	ResetPassword,
	RoleControl,
	StatusBadge,
	useInvitationAdmin,
	useUserAdmin,
	type VariantProps,
	YouTag,
} from "../lib/admin";
import { CreateInvitationDialog } from "./create-invitation-dialog";
import { CreateUserDialog } from "./create-user-dialog";
import { RolePermissionsDialog } from "./role-permissions-dialog";

const USER_COLS = "md:grid-cols-[minmax(0,1fr)_170px_110px_120px_150px]";
const OWNER_USER_COLS =
	"md:grid-cols-[minmax(0,1fr)_170px_110px_120px_150px_190px]";
const INVITE_COLS =
	"md:grid-cols-[minmax(0,1fr)_130px_minmax(0,1fr)_120px_120px_48px]";

function Field({ label, children }: { label: string; children: ReactNode }) {
	return (
		<div className="min-w-0">
			<span className="mb-1 block text-xs text-muted-foreground md:hidden">
				{label}
			</span>
			{children}
		</div>
	);
}

function Frame({
	cols,
	headers,
	children,
}: {
	cols: string;
	headers: string[];
	children: ReactNode;
}) {
	return (
		<div className="overflow-hidden rounded-lg border">
			<div className="overflow-x-auto">
				<div className="md:min-w-[860px]">
					<div
						className={`hidden gap-4 border-b bg-muted/40 px-4 py-2 md:grid ${cols}`}
					>
						{headers.map((h) => (
							<span
								key={h}
								className="text-xs font-medium text-muted-foreground"
							>
								{h}
							</span>
						))}
					</div>
					{children}
				</div>
			</div>
		</div>
	);
}

const rowClass =
	"grid grid-cols-2 gap-x-4 gap-y-3 border-b px-4 py-3 last:border-b-0 md:items-center md:py-2.5";

function Message({ children }: { children: ReactNode }) {
	return (
		<div className="px-4 py-8 text-center text-sm text-muted-foreground">
			{children}
		</div>
	);
}

export function UserManagementView({ me }: VariantProps) {
	const admin = useUserAdmin(me);
	const inv = useInvitationAdmin();
	const [tab, setTab] = useState("users");
	const { users, rows, isOwner } = admin;
	const cols = isOwner ? OWNER_USER_COLS : USER_COLS;
	const SortIcon = admin.direction === "asc" ? ArrowUp : ArrowDown;

	return (
		<div className="flex flex-col gap-4 p-4 md:p-6">
			<div>
				<h1 className="text-2xl font-semibold">User Management</h1>
				<p className="text-sm text-muted-foreground">
					Manage accounts and invitations
				</p>
			</div>

			<Tabs value={tab} onValueChange={setTab} className="gap-4">
				<div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b">
					<TabsList variant="line" className="h-auto self-end">
						<TabsTrigger value="users" className="px-3 pb-2.5">
							Users
							{users.data && (
								<span className="text-xs text-muted-foreground">
									{users.data.total}
								</span>
							)}
						</TabsTrigger>
						<TabsTrigger value="invitations" className="px-3 pb-2.5">
							Invitations
							{inv.invitations.data && (
								<span className="text-xs text-muted-foreground">
									{inv.invitations.data.total}
								</span>
							)}
						</TabsTrigger>
					</TabsList>
					<div className="flex items-center gap-2 pb-2">
						{tab === "users" ? (
							<>
								<RolePermissionsDialog />
								<CreateUserDialog me={me} />
							</>
						) : (
							<CreateInvitationDialog me={me} />
						)}
					</div>
				</div>
			</Tabs>

			{tab === "users" ? (
				<>
					<div className="flex items-center gap-2">
						<div className="relative min-w-0 flex-1 md:max-w-sm">
							<Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
							<Input
								value={admin.search}
								onChange={(e) => admin.setSearch(e.target.value)}
								placeholder="Search by username…"
								aria-label="Search users"
								className="pl-8"
							/>
						</div>
						<Button
							variant="outline"
							size="icon"
							aria-label={`Sort by username, ${admin.direction === "asc" ? "ascending" : "descending"}`}
							onClick={admin.toggleDirection}
						>
							<SortIcon />
						</Button>
					</div>
					<Frame
						cols={cols}
						headers={[
							"User",
							"Role",
							"Status",
							"Created",
							"Actions",
							...(isOwner ? ["API key"] : []),
						]}
					>
						{users.isLoading ? (
							Array.from({ length: 4 }).map((_, i) => (
								// biome-ignore lint/suspicious/noArrayIndexKey: static skeleton
								<div key={i} className={`${rowClass} ${cols}`}>
									<Skeleton className="col-span-2 h-5 w-40 md:col-span-1" />
									<Skeleton className="h-8 w-32" />
									<Skeleton className="h-5 w-20" />
									<Skeleton className="h-5 w-20" />
									<Skeleton className="col-span-2 h-8 w-32 md:col-span-1" />
									{isOwner && (
										<Skeleton className="col-span-2 h-8 w-28 md:col-span-1" />
									)}
								</div>
							))
						) : users.isError ? (
							<Message>
								<span className="text-destructive">Failed to load users. </span>
								<Button
									variant="outline"
									className="ml-2"
									onClick={() => users.refetch()}
								>
									Retry
								</Button>
							</Message>
						) : rows.length === 0 ? (
							<Message>No users match your search.</Message>
						) : (
							rows.map((user) => {
								const manageable = canManage(me, user);
								return (
									<div
										key={user.id}
										className={`${rowClass} ${cols} transition-colors hover:bg-muted/30`}
									>
										<div
											className={`col-span-2 min-w-0 truncate font-medium md:col-span-1 ${user.isActive ? "" : "text-muted-foreground"}`}
										>
											{user.username}
											{user.id === me.id && <YouTag />}
										</div>
										<Field label="Role">
											<RoleControl user={user} admin={admin} me={me} />
										</Field>
										<Field label="Status">
											<StatusBadge active={user.isActive} />
										</Field>
										<Field label="Created">
											<span className="text-sm text-muted-foreground">
												{formatDate(user.createdAt)}
											</span>
										</Field>
										<div className="flex items-center justify-end gap-2 md:justify-start">
											{manageable ? (
												<>
													<ActiveToggle
														user={user}
														admin={admin}
														className="w-20"
													/>
													<ResetPassword user={user} />
												</>
											) : (
												<span className="text-sm text-muted-foreground">—</span>
											)}
										</div>
										{isOwner && (
											<Field label="API key">
												<ApiKeyControl
													apiKey={admin.apiKeyByUser.get(user.id)}
												/>
											</Field>
										)}
									</div>
								);
							})
						)}
					</Frame>
				</>
			) : (
				<Frame
					cols={INVITE_COLS}
					headers={["Created by", "Role", "Used", "Created", "Expires", ""]}
				>
					{inv.invitations.isLoading ? (
						Array.from({ length: 3 }).map((_, i) => (
							// biome-ignore lint/suspicious/noArrayIndexKey: static skeleton
							<div key={i} className={`${rowClass} ${INVITE_COLS}`}>
								<Skeleton className="h-5 w-24" />
								<Skeleton className="h-5 w-20" />
								<Skeleton className="h-5 w-28" />
								<Skeleton className="h-5 w-20" />
								<Skeleton className="h-5 w-20" />
								<Skeleton className="size-8" />
							</div>
						))
					) : inv.invitations.isError ? (
						<Message>
							<span className="text-destructive">
								Failed to load invitations.{" "}
							</span>
							<Button
								variant="outline"
								className="ml-2"
								onClick={() => inv.invitations.refetch()}
							>
								Retry
							</Button>
						</Message>
					) : inv.items.length === 0 ? (
						<Message>No invitations.</Message>
					) : (
						inv.items.map((i) => (
							<div
								key={i.id}
								className={`${rowClass} ${INVITE_COLS} transition-colors hover:bg-muted/30`}
							>
								<Field label="Created by">
									<span className="truncate text-sm font-medium">
										{i.createdBy ?? "—"}
									</span>
								</Field>
								<Field label="Role">
									<span className="text-sm font-medium">
										{ROLE_LABELS[i.role] ?? i.role}
									</span>
								</Field>
								<Field label="Used">
									{i.usedAt ? (
										<span className="text-sm">
											<span className="text-green-500">
												{formatDate(i.usedAt)}
											</span>
											{i.usedBy && (
												<span className="text-muted-foreground">
													{" "}
													· {i.usedBy}
												</span>
											)}
										</span>
									) : (
										<span className="text-sm text-muted-foreground">—</span>
									)}
								</Field>
								<Field label="Created">
									<span className="text-sm text-muted-foreground">
										{formatDate(i.createdAt)}
									</span>
								</Field>
								<Field label="Expires">
									<span className="text-sm text-muted-foreground">
										{formatDate(i.expiresAt)}
									</span>
								</Field>
								<div className="col-span-2 flex md:col-span-1 md:justify-end">
									<Button
										variant="ghost"
										size="icon"
										className="text-muted-foreground hover:text-destructive"
										aria-label="Revoke invitation"
										disabled={!!i.usedAt || inv.revoke.isPending}
										onClick={() => inv.revoke.mutate(i.id)}
									>
										<Trash2 />
									</Button>
								</div>
							</div>
						))
					)}
				</Frame>
			)}
		</div>
	);
}
