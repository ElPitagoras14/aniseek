import { Navigate } from "@tanstack/react-router";
import { Skeleton } from "@/components/ui/skeleton";
import { useCurrentUser } from "@/features/access/hooks/use-current-user";
import { hasRole } from "@/features/access/lib/roles";
import { UserManagementView } from "./user-management-view";

export function UserManagementPage() {
	const { data: me, isLoading } = useCurrentUser();

	if (isLoading) {
		return (
			<div className="p-4 md:p-6">
				<Skeleton className="h-8 w-48" />
			</div>
		);
	}
	// The backend rejects these calls anyway; this just keeps members out of
	// a page that cannot work for them.
	if (!me || !hasRole(me.role, "admin")) {
		return <Navigate to="/home" replace />;
	}

	return <UserManagementView me={me} />;
}
