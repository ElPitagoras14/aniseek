import { useMemo } from "react";
import {
	getTodayWeekDay,
	groupAnimesByWeekDay,
	WEEK_DAYS,
} from "../lib/week-days";
import type { InEmissionAnime } from "../types";
import { CalendarDayColumn } from "./calendar-day-column";
import { CalendarGridSkeleton } from "./calendar-grid-skeleton";

interface CalendarGridProps {
	animes: InEmissionAnime[] | undefined;
	isLoading: boolean;
	isError: boolean;
	error: Error | null;
}

export function CalendarGrid({
	animes,
	isLoading,
	isError,
	error,
}: CalendarGridProps) {
	const grouped = useMemo(
		() => (animes ? groupAnimesByWeekDay(animes) : null),
		[animes],
	);
	const today = getTodayWeekDay();

	if (isLoading) return <CalendarGridSkeleton />;

	if (isError) {
		return (
			<p className="text-destructive text-sm">
				{error?.message ?? "Failed to load schedule"}
			</p>
		);
	}

	if (!grouped) {
		return (
			<p className="text-muted-foreground text-sm">No schedule available.</p>
		);
	}

	return (
		<div className="overflow-x-auto rounded-xl border bg-card/40">
			<div className="grid min-w-[63rem] grid-cols-7 divide-x">
				{WEEK_DAYS.map((day) => (
					<CalendarDayColumn
						key={day}
						day={day}
						animes={grouped[day]}
						isToday={day === today}
					/>
				))}
			</div>
		</div>
	);
}
