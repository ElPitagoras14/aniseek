import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { InEmissionAnime, WeekDay } from "../types";
import { CalendarPosterCard } from "./calendar-poster-card";

interface CalendarDayColumnProps {
	day: WeekDay;
	animes: InEmissionAnime[];
	isToday: boolean;
}

export function CalendarDayColumn({
	day,
	animes,
	isToday,
}: CalendarDayColumnProps) {
	return (
		<section
			aria-label={day}
			className={cn(
				"flex min-h-[22rem] flex-col gap-3 p-3",
				isToday && "bg-primary/10",
			)}
		>
			<header className="flex items-center justify-between gap-2">
				<h2
					className={cn(
						"text-sm font-semibold",
						isToday && "text-sidebar-primary",
					)}
				>
					{day}
				</h2>
				{isToday ? (
					<Badge variant="secondary">Today</Badge>
				) : (
					animes.length > 0 && (
						<span className="text-xs tabular-nums text-muted-foreground">
							{animes.length}
						</span>
					)
				)}
			</header>
			{animes.length === 0 ? (
				<>
					<div
						aria-hidden="true"
						className="aspect-[2/3] w-full rounded-lg border border-dashed opacity-40"
					/>
					<p className="sr-only">No animes airing on {day}.</p>
				</>
			) : (
				animes.map((anime, i) => (
					<CalendarPosterCard key={anime.id} anime={anime} index={i} />
				))
			)}
		</section>
	);
}
