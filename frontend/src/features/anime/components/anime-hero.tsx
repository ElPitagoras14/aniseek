import { Bookmark, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AnimeActions } from "@/features/anime/hooks/use-anime-actions";
import { formatLastScraped } from "@/features/anime/lib/format-last-scraped";
import type { AnimeDetail } from "@/features/anime/types";
import { cn } from "@/lib/utils";
import { AnimeStatusChip } from "./anime-status-chip";

function SaveButton({ actions }: { actions: AnimeActions }) {
	return (
		<Button
			size="lg"
			variant={actions.isSaved ? "secondary" : "default"}
			onClick={actions.toggleSave}
			disabled={actions.savePending}
			aria-pressed={actions.isSaved}
			className="px-4"
		>
			{actions.savePending ? (
				<Loader2 className="size-4 animate-spin" />
			) : (
				<Bookmark className={cn("size-4", actions.isSaved && "fill-current")} />
			)}
			{actions.isSaved ? "Saved" : "Save"}
		</Button>
	);
}

function RefreshButton({ actions }: { actions: AnimeActions }) {
	return (
		<Button
			size="lg"
			variant="outline"
			onClick={actions.refresh}
			disabled={actions.refreshPending}
			className="bg-background/40 px-4 backdrop-blur-sm"
		>
			<RefreshCw
				className={cn("size-4", actions.refreshPending && "animate-spin")}
			/>
			{actions.refreshPending ? "Refreshing…" : "Update Info"}
		</Button>
	);
}

export function AnimeHero({
	anime,
	actions,
}: {
	anime: AnimeDetail;
	actions: AnimeActions;
}) {
	const total = anime.episodes.length;
	const downloaded = anime.episodes.filter((e) => e.isUserDownloaded).length;

	return (
		<section className="grid grid-cols-[7.5rem_1fr] items-end gap-x-5 gap-y-5 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 motion-safe:duration-300 md:grid-cols-[12.5rem_1fr] md:gap-x-10">
			<img
				src={anime.poster}
				alt={anime.title}
				className="aspect-2/3 w-full rounded-xl object-cover shadow-2xl ring-1 ring-white/10"
			/>
			<div className="flex min-w-0 flex-col gap-3 md:gap-4">
				<AnimeStatusChip anime={anime} className="self-start" />
				<h1 className="text-balance text-2xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
					{anime.title}
				</h1>
				<p className="text-sm text-muted-foreground">
					<span className="tabular-nums text-foreground">{total}</span> episodes
					· <span className="tabular-nums text-emerald-400">{downloaded}</span>{" "}
					downloaded
					<span className="hidden md:inline">
						{" "}
						· {formatLastScraped(anime.lastScrapedAt)}
					</span>
				</p>
				<div className="hidden flex-wrap items-center gap-2 md:flex">
					<SaveButton actions={actions} />
					<RefreshButton actions={actions} />
				</div>
			</div>
			{/* Mobile: actions span the full width under the poster row */}
			<div className="col-span-2 flex flex-col gap-2 md:hidden">
				<div className="grid grid-cols-2 gap-2">
					<SaveButton actions={actions} />
					<RefreshButton actions={actions} />
				</div>
				<p className="text-xs text-muted-foreground">
					{formatLastScraped(anime.lastScrapedAt)}
				</p>
			</div>
		</section>
	);
}
