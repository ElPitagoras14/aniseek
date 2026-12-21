import { Link, useMatchRoute } from "@tanstack/react-router";
import { Ellipsis, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/auth";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { isAuthEnabled } from "@/config";
import { useCurrentUser } from "@/features/access/hooks/use-current-user";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { isVisibleTo, moreNavigationData } from "../sidebar-data";
import { LogoutDialog } from "./logout-dialog";
import { bottomNavItem, bottomNavPill } from "./nav-item-styles";

const row =
	"flex h-12 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium [&_svg]:size-5";

export function MoreMenu() {
	const { data: user } = useCurrentUser();
	const { logout } = useAuth();
	const matchRoute = useMatchRoute();
	const isMobile = useIsMobile();
	const [isOpen, setIsOpen] = useState(false);
	const [isLogoutOpen, setIsLogoutOpen] = useState(false);

	const sections = moreNavigationData.filter((section) =>
		isVisibleTo(section, user?.role),
	);
	const isActive = sections.some(
		(section) => !!matchRoute({ to: section.url, fuzzy: true }),
	);

	// The panel is portaled, so the nav's `md:hidden` does not hide it
	useEffect(() => {
		if (!isMobile) setIsOpen(false);
	}, [isMobile]);

	const requestLogout = () => {
		setIsOpen(false);
		// Single-user mode has no session to lose: skip the confirmation.
		if (isAuthEnabled) setIsLogoutOpen(true);
		else logout();
	};

	return (
		<>
			<Sheet open={isOpen} onOpenChange={setIsOpen}>
				<SheetTrigger
					className={cn(bottomNavItem, isActive && "text-foreground")}
					data-status={isActive ? "active" : undefined}
					aria-current={isActive ? "true" : undefined}
				>
					<span className={bottomNavPill}>
						<Ellipsis className="size-5" />
					</span>
					<span>More</span>
				</SheetTrigger>
				<SheetContent
					side="bottom"
					// Radix skips links when autofocusing, which would land on "Sign out"
					onOpenAutoFocus={(event) => {
						event.preventDefault();
						(event.currentTarget as HTMLElement).querySelector("a")?.focus();
					}}
					className="max-h-[85svh] gap-0 overflow-y-auto rounded-t-xl pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
				>
					<SheetHeader className="pr-12">
						<SheetTitle className="truncate">{user?.username}</SheetTitle>
						<SheetDescription>{user?.role}</SheetDescription>
					</SheetHeader>
					<nav aria-label="More" className="border-t px-2 pt-2">
						<ul>
							{sections.map((section) => (
								<li key={section.url}>
									<Link
										to={section.url}
										className={row}
										activeProps={{ className: "bg-muted" }}
										onClick={() => setIsOpen(false)}
									>
										<section.icon />
										<span>{section.title}</span>
									</Link>
								</li>
							))}
						</ul>
					</nav>
					<div className="mt-2 border-t px-2 pt-2">
						<button
							type="button"
							className={cn(row, "text-destructive")}
							onClick={requestLogout}
						>
							<LogOut />
							<span>Sign out</span>
						</button>
					</div>
				</SheetContent>
			</Sheet>

			{isAuthEnabled && (
				<LogoutDialog open={isLogoutOpen} onOpenChange={setIsLogoutOpen} />
			)}
		</>
	);
}
