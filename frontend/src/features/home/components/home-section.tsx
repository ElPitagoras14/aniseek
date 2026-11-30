import type { ComponentProps, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

/** Entrance: ease-out, 200ms, staggered by `i`. Disabled for reduced motion. */
export function HomeEnter({
	i = 0,
	className,
	style,
	...props
}: ComponentProps<"div"> & { i?: number }) {
	return (
		<div
			className={cn(
				"motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-1 motion-safe:duration-200 motion-safe:ease-out motion-safe:fill-mode-backwards",
				className,
			)}
			style={{ animationDelay: `${i * 45}ms`, ...style }}
			{...props}
		/>
	);
}

export function HomeSectionTitle({ children }: { children: ReactNode }) {
	return (
		<h2 className="flex items-center gap-2 text-base font-medium leading-snug">
			{children}
		</h2>
	);
}

export function HomeSectionError({
	message,
	onRetry,
}: {
	message: string;
	onRetry: () => void;
}) {
	return (
		<div className="flex items-center gap-3">
			<p className="text-sm text-destructive">{message}</p>
			<Button variant="outline" size="sm" onClick={onRetry}>
				Retry
			</Button>
		</div>
	);
}

export function HomeRowsSkeleton({ rows = 3 }: { rows?: number }) {
	return (
		<div className="flex flex-col gap-3">
			{Array.from({ length: rows }, (_, i) => (
				<div
					// biome-ignore lint/suspicious/noArrayIndexKey: static skeleton
					key={i}
					className="flex items-center gap-3"
				>
					<Skeleton className="h-12 w-9 shrink-0 rounded" />
					<div className="flex flex-1 flex-col gap-2">
						<Skeleton className="h-3.5 w-2/3" />
						<Skeleton className="h-3 w-1/3" />
					</div>
				</div>
			))}
		</div>
	);
}
