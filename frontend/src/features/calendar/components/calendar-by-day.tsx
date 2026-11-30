import { useEffect, useMemo, useRef, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import {
	getTodayWeekDay,
	groupAnimesByWeekDay,
	WEEK_DAYS,
} from "../lib/week-days";
import type { InEmissionAnime, WeekDay } from "../types";
import { CalendarByDaySkeleton } from "./calendar-by-day-skeleton";
import { CalendarPosterCard } from "./calendar-poster-card";

interface CalendarByDayProps {
	animes: InEmissionAnime[] | undefined;
	isLoading: boolean;
	isError: boolean;
	error: Error | null;
}

export function CalendarByDay({
	animes,
	isLoading,
	isError,
	error,
}: CalendarByDayProps) {
	const grouped = useMemo(
		() => (animes ? groupAnimesByWeekDay(animes) : null),
		[animes],
	);
	const today = getTodayWeekDay();
	const [day, setDay] = useState<WeekDay>(today);
	const scrollerRef = useRef<HTMLDivElement>(null);
	const isFirstScroll = useRef(true);

	// Keep the active tab centered in the horizontally scrolling tab bar.
	// biome-ignore lint/correctness/useExhaustiveDependencies: re-run when the tabs render or the day changes
	useEffect(() => {
		const scroller = scrollerRef.current;
		const active = scroller?.querySelector<HTMLElement>(
			'[role="tab"][data-state="active"]',
		);
		if (!scroller || !active) return;
		const reduced = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		scroller.scrollTo({
			left: active.offsetLeft - (scroller.clientWidth - active.offsetWidth) / 2,
			behavior: isFirstScroll.current || reduced ? "auto" : "smooth",
		});
		isFirstScroll.current = false;
	}, [day, isLoading, isError, grouped]);

	if (isLoading) return <CalendarByDaySkeleton />;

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
		<Tabs
			value={day}
			onValueChange={(v) => setDay(v as WeekDay)}
			className="flex flex-col gap-4"
		>
			<div
				ref={scrollerRef}
				className="relative -mx-4 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden"
			>
				<TabsList className="min-w-max">
					{WEEK_DAYS.map((d) => {
						const count = grouped[d].length;
						return (
							<TabsTrigger
								key={d}
								value={d}
								className={cn(
									"min-w-16 gap-1.5 md:min-w-24",
									d === today && "text-sidebar-primary",
								)}
							>
								<span className="hidden md:inline">{d}</span>
								<span className="md:hidden">{d.slice(0, 3)}</span>
								{count > 0 && (
									<span className="text-xs tabular-nums opacity-60">
										{count}
									</span>
								)}
							</TabsTrigger>
						);
					})}
				</TabsList>
			</div>
			{WEEK_DAYS.map((d) => (
				<TabsContent key={d} value={d}>
					{grouped[d].length === 0 ? (
						<p className="text-muted-foreground text-sm py-4">
							No animes airing on {d}.
						</p>
					) : (
						<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
							{grouped[d].map((anime, i) => (
								<CalendarPosterCard key={anime.id} anime={anime} index={i} />
							))}
						</div>
					)}
				</TabsContent>
			))}
		</Tabs>
	);
}
