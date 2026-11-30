import {
	ChevronLeft,
	ChevronRight,
	Download,
	Loader2,
	Play,
} from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { AnimeActions } from "@/features/anime/hooks/use-anime-actions";
import type { EpisodeInfo } from "@/features/anime/types";
import { EpisodeStateIcon } from "./episode-state-icon";

const PAGE_SIZE = 50;

function EpisodeTile({
	ep,
	actions,
}: {
	ep: EpisodeInfo;
	actions: AnimeActions;
}) {
	return (
		<li className="flex flex-col gap-3 rounded-lg border bg-card/80 p-3">
			<div className="flex items-center justify-between">
				<span className="text-sm text-muted-foreground">Episode</span>
				<EpisodeStateIcon ep={ep} />
			</div>
			<div className="flex items-end justify-between">
				<span className="text-3xl font-semibold leading-none tabular-nums">
					{ep.id}
				</span>
				<div className="-mb-1 -mr-1 flex">
					<Button
						variant="ghost"
						size="icon"
						onClick={() => actions.downloadOne(ep.id)}
						disabled={actions.isEpisodePending(ep.id)}
						aria-label={`Download episode ${ep.id}`}
					>
						{actions.isEpisodePending(ep.id) ? (
							<Loader2 className="size-4 animate-spin" />
						) : (
							<Download className="size-4" />
						)}
					</Button>
					<Button
						asChild
						variant="ghost"
						size="icon"
						aria-label={`Play episode ${ep.id}`}
					>
						<a href={ep.url} target="_blank" rel="noreferrer">
							<Play className="size-4" />
						</a>
					</Button>
				</div>
			</div>
		</li>
	);
}

/** Tiles are paginated (50 per page) so animes with 1000+ episodes stay light. */
export function EpisodesGrid({
	episodes,
	actions,
}: {
	episodes: EpisodeInfo[];
	actions: AnimeActions;
}) {
	const [page, setPage] = useState(1);
	const topRef = useRef<HTMLDivElement>(null);

	const totalPages = Math.max(1, Math.ceil(episodes.length / PAGE_SIZE));
	const current = Math.min(page, totalPages);
	const start = (current - 1) * PAGE_SIZE;
	const visible = episodes.slice(start, start + PAGE_SIZE);

	const goTo = (next: number) => {
		setPage(next);
		topRef.current?.scrollIntoView({ block: "start" });
	};

	return (
		<div ref={topRef} className="scroll-mt-20">
			{totalPages > 1 && (
				<nav
					aria-label="Episodes pagination"
					className="flex items-center justify-between gap-3 pb-3"
				>
					<span className="text-sm tabular-nums text-muted-foreground">
						{start + 1}–{start + visible.length} of {episodes.length}
					</span>
					<div className="flex items-center gap-2">
						<span className="text-sm tabular-nums text-muted-foreground">
							Page {current} of {totalPages}
						</span>
						<Button
							variant="outline"
							size="icon-lg"
							onClick={() => goTo(current - 1)}
							disabled={current <= 1}
							aria-label="Previous page"
						>
							<ChevronLeft className="size-4" />
						</Button>
						<Button
							variant="outline"
							size="icon-lg"
							onClick={() => goTo(current + 1)}
							disabled={current >= totalPages}
							aria-label="Next page"
						>
							<ChevronRight className="size-4" />
						</Button>
					</div>
				</nav>
			)}
			<ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
				{visible.map((ep) => (
					<EpisodeTile key={ep.id} ep={ep} actions={actions} />
				))}
			</ul>
		</div>
	);
}
