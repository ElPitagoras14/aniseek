import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatBytes } from "@/lib/format-bytes";
import { episodeFileUrl } from "../api";
import type { DownloadProgress } from "../hooks/use-download-progress";
import type { EpisodeDownload } from "../types";
import { DownloadStatusLabel } from "./download-progress";
import { DownloadRowActions } from "./download-row-actions";

interface DownloadRowProps {
	item: EpisodeDownload;
	progress?: DownloadProgress;
	index?: number;
}

export const ROW_COLS =
	"grid-cols-[40px_minmax(0,1fr)_auto] md:grid-cols-[40px_minmax(0,1fr)_72px_220px_96px_80px]";

export function DownloadRow({ item, progress, index = 0 }: DownloadRowProps) {
	const liveStatus = progress?.state ?? item.status;
	const meta = progress?.meta ?? {};
	const size = formatBytes(meta.size ?? item.size);
	const hasSize = size !== "—";

	return (
		// Below md the row is a card; the md:contents wrapper lets its children
		// become the desktop grid cells.
		<div
			style={{ animationDelay: `${Math.min(index, 8) * 30}ms` }}
			className={`grid ${ROW_COLS} animate-in items-start gap-x-3 border-b px-3 py-2.5 duration-200 ease-out fade-in-0 fill-mode-both last:border-b-0 slide-in-from-bottom-1 motion-reduce:animate-none md:items-center md:gap-x-4 md:px-4`}
		>
			<img
				src={item.poster}
				alt=""
				loading="lazy"
				className="aspect-2/3 w-10 shrink-0 rounded object-cover"
			/>

			<div className="flex min-w-0 flex-col gap-1 md:contents">
				<p className="line-clamp-2 text-sm font-medium md:line-clamp-1">
					{item.title}
				</p>

				<span className="text-xs text-muted-foreground md:hidden">
					Ep {item.episodeNumber}
					{hasSize && ` · ${size}`}
				</span>

				<span className="hidden text-sm tabular-nums text-muted-foreground md:block">
					{item.episodeNumber}
				</span>

				<div className="md:min-w-0">
					<DownloadStatusLabel status={item.status} progress={progress} />
				</div>

				<span className="hidden text-right text-sm tabular-nums text-muted-foreground md:block">
					{size}
				</span>
			</div>

			<div className="flex items-center justify-end">
				{liveStatus === "SUCCESS" && (
					<Button
						variant="ghost"
						size="icon"
						asChild
						aria-label={`Download ${item.title} episode ${item.episodeNumber}`}
					>
						<a href={episodeFileUrl(item.animeId, item.episodeNumber)} download>
							<Download className="size-4" />
						</a>
					</Button>
				)}
				<DownloadRowActions
					animeId={item.animeId}
					episodeNumber={item.episodeNumber}
					status={liveStatus}
				/>
			</div>
		</div>
	);
}
