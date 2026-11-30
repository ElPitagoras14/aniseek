import { Skeleton } from "@/components/ui/skeleton";
import { WEEK_DAYS } from "../lib/week-days";

export function CalendarGridSkeleton() {
	return (
		<div className="overflow-x-auto rounded-xl border">
			<div className="grid min-w-[63rem] grid-cols-7 divide-x">
				{WEEK_DAYS.map((day) => (
					<div key={day} className="flex flex-col gap-3 p-3">
						<Skeleton className="h-5 w-20" />
						<Skeleton className="aspect-[2/3] w-full rounded-lg" />
						<Skeleton className="h-3 w-3/4" />
					</div>
				))}
			</div>
		</div>
	);
}
