import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Page header + controls strip that stays pinned while a grid scrolls beneath.
// Pinned from md up only: on phones the sticky mobile header and the bottom
// nav already take space, so it scrolls with the page there.
export function StickyToolbar({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<div
			className={cn(
				"border-b bg-background/85 px-4 py-3 backdrop-blur-md md:sticky md:top-0 md:z-20 md:px-6",
				className,
			)}
		>
			{children}
		</div>
	);
}
