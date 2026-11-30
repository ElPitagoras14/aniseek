import { Badge } from "@/components/ui/badge";
import { useCurrentUser } from "@/features/access/hooks/use-current-user";
import { cn } from "@/lib/utils";
import { HomeEnter } from "./home-section";

interface HomeWelcomeProps {
	className?: string;
}

export function HomeWelcome({ className }: HomeWelcomeProps) {
	const { data: user } = useCurrentUser();
	const username = user?.username ?? "there";
	const role = user?.role ?? "user";
	const longDate = new Intl.DateTimeFormat("en-US", {
		dateStyle: "full",
	}).format(new Date());

	return (
		<HomeEnter className={cn("flex min-w-0 flex-col gap-1", className)}>
			<p className="text-xs text-muted-foreground">{longDate}</p>
			<div className="flex min-w-0 items-center gap-2">
				<h1 className="truncate text-2xl font-semibold tracking-tight">
					Welcome back, {username}
				</h1>
				<Badge variant="secondary" className="shrink-0 capitalize">
					{role}
				</Badge>
			</div>
		</HomeEnter>
	);
}
