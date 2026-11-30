import { Skeleton } from "@/components/ui/skeleton";

export function CalendarByDaySkeleton() {
	return (
		<div className="flex flex-col gap-4">
			<Skeleton className="h-9 w-full max-w-md" />
			<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
				{Array.from({ length: 6 }).map((_, i) => (
					<div
						// biome-ignore lint/suspicious/noArrayIndexKey: static skeleton
						key={i}
						className="flex flex-col gap-1.5"
					>
						<Skeleton className="aspect-[2/3] w-full rounded-lg" />
						<Skeleton className="h-3 w-3/4" />
					</div>
				))}
			</div>
		</div>
	);
}
