import type { DownloadProgress } from "../hooks/use-download-progress";
import type { EpisodeDownloadList } from "../types";
import { DownloadRow, ROW_COLS } from "./download-row";
import { DownloadRowSkeleton } from "./download-row-skeleton";
import { DownloadsPagination } from "./downloads-pagination";

interface DownloadsListProps {
	data: EpisodeDownloadList | undefined;
	isLoading: boolean;
	isError: boolean;
	error: Error | null;
	progressMap: Record<string, DownloadProgress>;
	page: number;
	limit: number;
	onPageChange: (page: number) => void;
	onLimitChange: (limit: number) => void;
	q: string;
}

function EmptyNotice({ children }: { children: string }) {
	return (
		<div className="rounded-xl border border-dashed p-6">
			<p className="text-sm text-muted-foreground">{children}</p>
		</div>
	);
}

export function DownloadsList({
	data,
	isLoading,
	isError,
	error,
	progressMap,
	page,
	limit,
	onPageChange,
	onLimitChange,
	q,
}: DownloadsListProps) {
	if (isLoading) {
		return (
			<div className="overflow-hidden rounded-lg border">
				{Array.from({ length: 6 }).map((_, i) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
					<DownloadRowSkeleton key={i} />
				))}
			</div>
		);
	}

	if (isError) {
		return (
			<p className="text-sm text-destructive">
				{error?.message ?? "Failed to load downloads"}
			</p>
		);
	}

	if (!data || data.items.length === 0) {
		return (
			<EmptyNotice>
				{q ? "No downloads match your search." : "No downloads yet."}
			</EmptyNotice>
		);
	}

	return (
		<div className="flex flex-col gap-4">
			<div className="overflow-hidden rounded-lg border">
				<div
					className={`hidden gap-x-4 border-b bg-muted/40 px-4 py-2 text-xs font-medium text-muted-foreground md:grid ${ROW_COLS}`}
				>
					<span className="col-span-2">Title</span>
					<span>Episode</span>
					<span>Status</span>
					<span className="text-right">Size</span>
					<span />
				</div>
				{data.items.map((item, i) => (
					<DownloadRow
						key={item.id}
						item={item}
						index={i}
						progress={item.jobId ? progressMap[item.jobId] : undefined}
					/>
				))}
			</div>
			<DownloadsPagination
				page={page}
				total={data.total}
				limit={limit}
				onPageChange={onPageChange}
				onLimitChange={onLimitChange}
			/>
		</div>
	);
}
