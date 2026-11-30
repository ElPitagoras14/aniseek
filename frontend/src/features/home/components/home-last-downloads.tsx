import { useQuery } from "@tanstack/react-query";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { episodeFileUrl } from "@/features/downloads/api";
import { downloadsLastQueryOptions } from "../api";
import { formatRelative } from "../lib/format-relative";
import {
	HomeEnter,
	HomeRowsSkeleton,
	HomeSectionError,
	HomeSectionTitle,
} from "./home-section";

interface HomeLastDownloadsProps {
	className?: string;
}

export function HomeLastDownloads({ className }: HomeLastDownloadsProps) {
	const { data, isLoading, isError, refetch } = useQuery(
		downloadsLastQueryOptions,
	);

	const items =
		data?.items.filter((i) => i.status === "SUCCESS").slice(0, 4) ?? [];

	return (
		<HomeEnter i={4} className={`flex flex-col gap-3 ${className ?? ""}`}>
			<HomeSectionTitle>Recent downloads</HomeSectionTitle>
			{isLoading ? (
				<HomeRowsSkeleton rows={4} />
			) : isError ? (
				<HomeSectionError
					message="Failed to load recent downloads."
					onRetry={() => refetch()}
				/>
			) : items.length === 0 ? (
				<div className="rounded-xl border border-dashed p-4">
					<p className="text-sm text-muted-foreground">No downloads yet.</p>
				</div>
			) : (
				<Card className="gap-0 py-0">
					<ul className="divide-y divide-border">
						{items.map((item) => (
							<li key={item.id} className="flex items-center gap-3 px-4 py-3">
								<img
									src={item.poster}
									alt=""
									loading="lazy"
									className="h-14 w-10 shrink-0 rounded object-cover"
								/>
								<div className="min-w-0 flex-1">
									<p className="truncate text-sm font-medium">{item.title}</p>
									<p className="text-xs text-muted-foreground">
										Episode {item.episodeNumber} ·{" "}
										{formatRelative(item.downloadedAt)}
									</p>
								</div>
								<Button
									variant="ghost"
									size="icon"
									asChild
									className="size-10 shrink-0"
									aria-label={`Download ${item.title} episode ${item.episodeNumber}`}
								>
									<a
										href={episodeFileUrl(item.animeId, item.episodeNumber)}
										download
									>
										<Download className="size-4" />
									</a>
								</Button>
							</li>
						))}
					</ul>
				</Card>
			)}
		</HomeEnter>
	);
}
