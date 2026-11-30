import { Skeleton } from "@/components/ui/skeleton";
import { ROW_COLS } from "./download-row";

export function DownloadRowSkeleton() {
	return (
		<div
			className={`grid ${ROW_COLS} items-center gap-x-3 border-b px-3 py-2.5 last:border-b-0 md:gap-x-4 md:px-4`}
		>
			<Skeleton className="aspect-2/3 w-10 rounded" />
			<div className="flex flex-col gap-2">
				<Skeleton className="h-4 w-3/4" />
				<Skeleton className="h-3 w-24 md:hidden" />
			</div>
			<Skeleton className="hidden h-3 w-8 md:block" />
			<Skeleton className="hidden h-2 w-full rounded-full md:block" />
			<Skeleton className="ml-auto hidden h-3 w-14 md:block" />
			<Skeleton className="ml-auto size-8 rounded-lg" />
		</div>
	);
}
