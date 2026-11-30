import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Calendar } from "lucide-react";
import { useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { inEmissionQueryOptions } from "@/features/calendar/api";
import { CalendarAnimeCard } from "@/features/calendar/components/calendar-anime-card";
import { todayWeekday } from "../lib/today-weekday";
import {
	HomeEnter,
	HomeRowsSkeleton,
	HomeSectionError,
	HomeSectionTitle,
} from "./home-section";

interface HomeTodayCalendarProps {
	className?: string;
}

export function HomeTodayCalendar({ className }: HomeTodayCalendarProps) {
	const { data, isLoading, isError, refetch } = useQuery(
		inEmissionQueryOptions,
	);
	const today = todayWeekday();

	const todaysAnimes = useMemo(
		() => (data ?? []).filter((a) => a.weekDay === today).slice(0, 4),
		[data, today],
	);

	return (
		<HomeEnter i={3} className={`flex flex-col gap-3 ${className ?? ""}`}>
			<HomeSectionTitle>
				<Calendar className="size-4 text-muted-foreground" />
				Today
				<Badge variant="outline">{today}</Badge>
			</HomeSectionTitle>
			{isLoading ? (
				<HomeRowsSkeleton rows={1} />
			) : isError ? (
				<HomeSectionError
					message="Failed to load today's schedule."
					onRetry={() => refetch()}
				/>
			) : todaysAnimes.length === 0 ? (
				<div className="flex flex-col items-start gap-3 rounded-xl border border-dashed p-4 sm:flex-row sm:items-center sm:justify-between">
					<p className="text-sm text-muted-foreground">
						No animes airing today.
					</p>
					<Button variant="outline" size="sm" asChild>
						<Link to="/calendar">Browse calendar</Link>
					</Button>
				</div>
			) : (
				<div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
					{todaysAnimes.map((anime) => (
						<CalendarAnimeCard key={anime.id} anime={anime} />
					))}
				</div>
			)}
		</HomeEnter>
	);
}
