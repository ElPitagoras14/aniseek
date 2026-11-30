import { Command } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { appVersion } from "@/config";
import { cn } from "@/lib/utils";

interface LandingLogoProps {
	showVersion?: boolean;
	className?: string;
}

export function LandingLogo({ showVersion, className }: LandingLogoProps) {
	return (
		<div className={cn("flex items-center gap-2", className)}>
			<div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
				<Command className="size-4" />
			</div>
			<span className="font-semibold text-base">AniSeek</span>
			{showVersion && (
				<Badge variant="secondary" className="font-mono">
					v{appVersion}
				</Badge>
			)}
		</div>
	);
}
