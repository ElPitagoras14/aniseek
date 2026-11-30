import { Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import type { InEmissionAnime } from "../types";

interface CalendarPosterCardProps {
	anime: InEmissionAnime;
	index: number;
}

export function CalendarPosterCard({ anime, index }: CalendarPosterCardProps) {
	return (
		<Link
			to="/anime/$slug"
			params={{ slug: anime.id }}
			style={
				{ animationDelay: `${Math.min(index, 12) * 28}ms` } as CSSProperties
			}
			className="group flex flex-col gap-1.5 rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 motion-safe:duration-200 motion-safe:fill-mode-both"
		>
			<div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg border bg-muted">
				<img
					src={anime.poster}
					alt=""
					loading="lazy"
					className="size-full object-cover transition-transform duration-200 ease-out group-hover:scale-105"
				/>
			</div>
			<span className="line-clamp-2 text-xs font-medium leading-tight">
				{anime.title}
			</span>
		</Link>
	);
}
