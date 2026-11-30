import { Skeleton } from "@/components/ui/skeleton";

export function AnimeDetailSkeleton() {
	return (
		<div className="mx-auto w-full max-w-6xl px-4 py-6 md:px-10 md:py-10">
			<div className="grid grid-cols-[7.5rem_1fr] gap-5 md:grid-cols-[12.5rem_1fr] md:gap-10">
				<Skeleton className="aspect-2/3 w-full rounded-xl" />
				<div className="flex flex-col justify-end gap-3">
					<Skeleton className="h-6 w-28 rounded-full" />
					<Skeleton className="h-9 w-full md:h-14 md:w-3/4" />
					<Skeleton className="h-4 w-40" />
					<div className="mt-2 flex gap-2">
						<Skeleton className="h-9 w-24" />
						<Skeleton className="h-9 w-32" />
					</div>
				</div>
			</div>
			<div className="mt-8 flex flex-col gap-3">
				<Skeleton className="h-4 w-full max-w-2xl" />
				<Skeleton className="h-4 w-full max-w-2xl" />
				<Skeleton className="h-4 w-2/3 max-w-2xl" />
			</div>
			<div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
				{Array.from({ length: 5 }, (_, i) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: static placeholders
					<Skeleton key={i} className="h-24 rounded-lg" />
				))}
			</div>
		</div>
	);
}
