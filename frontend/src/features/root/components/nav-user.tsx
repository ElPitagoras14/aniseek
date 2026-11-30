import { LogOut, UserRound } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/auth";
import { Button } from "@/components/ui/button";
import {
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";
import { isAuthEnabled } from "@/config";
import { useCurrentUser } from "@/features/access/hooks/use-current-user";
import { LogoutDialog } from "./logout-dialog";

export function NavUser() {
	const { data: user } = useCurrentUser();
	const { logout } = useAuth();
	const [isLogoutOpen, setIsLogoutOpen] = useState(false);

	// Single-user mode has no session to lose: skip the confirmation.
	const requestLogout = () => (isAuthEnabled ? setIsLogoutOpen(true) : logout());

	return (
		<SidebarMenu>
			<SidebarMenuItem>
				<SidebarMenuButton
					size="lg"
					className="hover:bg-white/0 active:bg-white/0"
					asChild
				>
					<div>
						<div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
							<UserRound className="size-4" />
						</div>
						<div className="grid flex-1 text-left text-sm leading-tight">
							<span className="truncate font-medium">{user?.username}</span>
							<span className="truncate text-xs">{user?.role}</span>
						</div>
						<Button
							variant="ghost"
							size="icon"
							aria-label="Sign out"
							onClick={(e) => {
								e.stopPropagation();
								requestLogout();
							}}
						>
							<LogOut className="size-4" />
						</Button>
					</div>
				</SidebarMenuButton>

				{isAuthEnabled && (
					<LogoutDialog open={isLogoutOpen} onOpenChange={setIsLogoutOpen} />
				)}
			</SidebarMenuItem>
		</SidebarMenu>
	);
}
