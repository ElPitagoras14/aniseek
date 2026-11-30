import { Link } from "@tanstack/react-router";
import { Bookmark, Loader2 } from "lucide-react";
import { useToggleSaved } from "@/hooks/use-toggle-saved";
import { cn } from "@/lib/utils";
import type { AnimeInfo } from "../types";

interface AnimeCardProps {
	anime: AnimeInfo;
	/** Position in the grid; drives the staggered entrance. */
	index?: number;
}

export function AnimeCard({ anime, index = 0 }: AnimeCardProps) {
	const { isSaved, isPending, toggle } = useToggleSaved({
		id: anime.id,
		title: anime.title,
		initialSaved: anime.isSaved,
	});

	return (
		<Link
			to="/anime/$slug"
			params={{ slug: anime.id }}
			style={{ animationDelay: `${Math.min(index, 12) * 24}ms` }}
			className="group relative block aspect-[2/3] overflow-hidden rounded-xl bg-muted outline-none ring-1 ring-border animate-in fade-in slide-in-from-bottom-2 duration-300 ease-out fill-mode-both focus-visible:ring-2 focus-visible:ring-ring motion-reduce:animate-none"
		>
			<img
				src={anime.poster}
				alt=""
				loading="lazy"
				className="size-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
			/>
			<div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-1.5 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-3 pb-3 pt-16">
				<span className="line-clamp-2 text-sm font-medium leading-tight text-white">
					{anime.title}
				</span>
				<span className="w-fit rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-medium text-white/90 backdrop-blur-sm">
					{anime.type}
				</span>
			</div>
			<button
				type="button"
				disabled={isPending}
				aria-pressed={isSaved}
				aria-label={isSaved ? "Remove from saved" : "Save"}
				onClick={(e) => {
					e.preventDefault();
					e.stopPropagation();
					toggle();
				}}
				className="absolute right-2 top-2 grid size-10 place-items-center rounded-full bg-background/70 text-foreground outline-none backdrop-blur-sm transition-[background-color,transform] duration-150 ease-out hover:bg-background/90 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95"
			>
				{isPending ? (
					<Loader2 className="size-5 animate-spin" />
				) : (
					<Bookmark
						className={cn(
							"size-5",
							isSaved && "fill-sidebar-primary text-sidebar-primary",
						)}
					/>
				)}
			</button>
		</Link>
	);
}
