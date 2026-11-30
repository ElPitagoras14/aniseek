import { ListPlus, Loader2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import type { AnimeActions } from "@/features/anime/hooks/use-anime-actions";
import type { EpisodeInfo } from "@/features/anime/types";
import { EpisodesGrid } from "./episodes-grid";
import { EpisodesRangeForm } from "./episodes-range-form";

interface EpisodesSectionProps {
	episodes: EpisodeInfo[];
	actions: AnimeActions;
}

export function EpisodesSection({ episodes, actions }: EpisodesSectionProps) {
	const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

	const sorted = useMemo(
		() =>
			[...episodes].sort((a, b) =>
				sortOrder === "asc" ? a.id - b.id : b.id - a.id,
			),
		[episodes, sortOrder],
	);
	const downloaded = episodes.filter((e) => e.isUserDownloaded).length;

	return (
		<section className="mt-12 md:mt-16" aria-labelledby="anime-episodes">
			<div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
				<div className="flex items-baseline gap-3">
					<h2
						id="anime-episodes"
						className="text-lg font-semibold tracking-tight"
					>
						Episodes
					</h2>
					{episodes.length > 0 && (
						<span className="text-sm tabular-nums text-muted-foreground">
							{downloaded} of {episodes.length} downloaded
						</span>
					)}
				</div>
				{actions.missingCount > 0 && (
					<Button
						variant="outline"
						onClick={actions.downloadMissing}
						disabled={actions.bulkPending}
					>
						{actions.bulkPending ? (
							<Loader2 className="size-4 animate-spin" />
						) : (
							<ListPlus className="size-4" />
						)}
						Download missing
						<span className="tabular-nums text-muted-foreground">
							{actions.missingCount}
						</span>
					</Button>
				)}
			</div>

			{episodes.length > 0 && (
				<EpisodesRangeForm
					maxEpisode={episodes.length}
					actions={actions}
					sortOrder={sortOrder}
					onToggleSort={() =>
						setSortOrder((o) => (o === "asc" ? "desc" : "asc"))
					}
					className="mb-3 max-w-2xl"
				/>
			)}

			{episodes.length === 0 ? (
				<div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
					No episodes available.
				</div>
			) : (
				<EpisodesGrid key={sortOrder} episodes={sorted} actions={actions} />
			)}
		</section>
	);
}
