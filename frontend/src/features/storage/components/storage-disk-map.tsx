import { HardDrive } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useHasRole } from "@/features/access/hooks/use-current-user";
import type { StorageResponse } from "@/features/storage/types";
import { formatBytes } from "@/lib/format-bytes";
import { DeleteAnimeDialog } from "./delete-anime-dialog";
import { StoragePagination } from "./storage-pagination";

const SHADES = [
	"var(--chart-1)",
	"var(--chart-2)",
	"var(--chart-3)",
	"var(--chart-4)",
	"var(--chart-5)",
];

interface StorageDiskMapProps {
	data: StorageResponse | undefined;
	isLoading: boolean;
	isError: boolean;
	refetch: () => void;
	episodesDownloaded: number | undefined;
	isStatsLoading: boolean;
	isStatsError: boolean;
	page: number;
	limit: number;
	onPageChange: (page: number) => void;
	onLimitChange: (limit: number) => void;
	// Rendered between the summary card and the list (the search input).
	children?: ReactNode;
}

const ERROR_DASH = <span className="text-destructive">—</span>;

// The disk total is the hero; each row shows its share of that total. Hovering
// (or focusing) a bar segment or a row highlights its counterpart.
export function StorageDiskMap({
	data,
	isLoading,
	isError,
	refetch,
	episodesDownloaded,
	isStatsLoading,
	isStatsError,
	page,
	limit,
	onPageChange,
	onLimitChange,
	children,
}: StorageDiskMapProps) {
	// Deleting global files is admin-only: a member never sees the button.
	const canDelete = useHasRole("admin");
	const [active, setActive] = useState<number | null>(null);

	const items = data?.items ?? [];
	const total = data?.totalSize ?? 0;
	const shown = items.reduce((acc, item) => acc + item.size, 0);
	const rest = Math.max(0, total - shown);
	const pct = (n: number) => (total > 0 ? (n / total) * 100 : 0);
	const activeItem = active !== null ? items[active] : undefined;

	const dim = (i: number) =>
		active !== null && active !== i ? "opacity-35" : "opacity-100";
	const hoverProps = (i: number) => ({
		onMouseEnter: () => setActive(i),
		onMouseLeave: () => setActive(null),
		onFocus: () => setActive(i),
		onBlur: () => setActive(null),
	});

	return (
		<>
			<Card className="transition-shadow duration-200 ease-out hover:ring-foreground/20">
				<CardContent className="flex flex-col gap-4">
					<div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
						<div className="flex flex-col gap-1">
							<span className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground">
								<HardDrive className="size-4" /> Total storage
							</span>
							{isError ? (
								<span className="text-4xl font-bold text-destructive">—</span>
							) : isLoading ? (
								<Skeleton className="h-12 w-40" />
							) : (
								<span className="text-5xl font-bold tabular-nums tracking-tight">
									{formatBytes(total)}
								</span>
							)}
						</div>
						<dl className="flex gap-8">
							<div>
								<dt className="text-xs uppercase tracking-wide text-muted-foreground">
									Animes
								</dt>
								<dd className="text-2xl font-semibold tabular-nums">
									{isError ? (
										ERROR_DASH
									) : isLoading ? (
										<Skeleton className="mt-1 h-7 w-10" />
									) : (
										(data?.total ?? 0)
									)}
								</dd>
							</div>
							<div>
								<dt className="text-xs uppercase tracking-wide text-muted-foreground">
									Episodes downloaded
								</dt>
								<dd className="text-2xl font-semibold tabular-nums">
									{isStatsError ? (
										ERROR_DASH
									) : isStatsLoading ? (
										<Skeleton className="mt-1 h-7 w-10" />
									) : (
										episodesDownloaded
									)}
								</dd>
							</div>
						</dl>
					</div>
					<div className="flex h-3 w-full gap-0.5 overflow-hidden rounded-full bg-muted">
						{!isLoading &&
							!isError &&
							items.map((item, i) => (
								<button
									type="button"
									key={item.id}
									{...hoverProps(i)}
									aria-label={`${item.title}, ${formatBytes(item.size)}`}
									className={`h-full min-w-[3px] cursor-default outline-none transition-opacity duration-150 ease-out focus-visible:ring-2 focus-visible:ring-ring ${dim(i)}`}
									style={{
										width: `${pct(item.size)}%`,
										background: SHADES[i % SHADES.length],
									}}
								/>
							))}
						{!isLoading && !isError && rest > 0 && (
							<div
								className="h-full bg-foreground/15"
								style={{ width: `${pct(rest)}%` }}
							/>
						)}
					</div>
					<div className="min-h-5 text-sm" aria-live="polite">
						{activeItem && (
							<span className="flex items-baseline gap-2">
								<span
									className="size-2 shrink-0 self-center rounded-full"
									style={{
										background: SHADES[(active ?? 0) % SHADES.length],
									}}
									aria-hidden
								/>
								<span className="truncate">{activeItem.title}</span>
								<span className="shrink-0 tabular-nums text-muted-foreground">
									{formatBytes(activeItem.size)} ·{" "}
									{pct(activeItem.size).toFixed(1)}%
								</span>
							</span>
						)}
					</div>
				</CardContent>
			</Card>

			{children}

			<div>
				<ol className="flex flex-col divide-y rounded-xl border">
					{isLoading ? (
						Array.from({ length: Math.min(limit, 6) }).map((_, i) => (
							// biome-ignore lint/suspicious/noArrayIndexKey: static skeleton
							<li key={i} className="flex flex-col gap-2 p-4">
								<Skeleton className="h-4 w-48" />
								<Skeleton className="h-1.5 w-full" />
							</li>
						))
					) : isError ? (
						<li className="flex flex-wrap items-center gap-3 px-4 py-4">
							<p className="text-sm text-destructive">
								Failed to load storage data.
							</p>
							<Button variant="outline" size="sm" onClick={refetch}>
								Retry
							</Button>
						</li>
					) : items.length === 0 ? (
						<li className="p-10 text-center text-sm text-muted-foreground">
							No storage data.
						</li>
					) : (
						items.map((item, i) => (
							<li
								key={item.id}
								{...hoverProps(i)}
								className={`flex items-center gap-3 px-4 py-3 transition-colors duration-150 ease-out ${
									active === i ? "bg-muted/50" : ""
								}`}
							>
								<span className="hidden w-6 text-sm tabular-nums text-muted-foreground md:block">
									{(page - 1) * limit + i + 1}
								</span>
								<div className="flex min-w-0 flex-1 flex-col gap-1.5">
									<div className="flex items-baseline justify-between gap-3">
										<span className="truncate">{item.title}</span>
										<span className="shrink-0 text-sm tabular-nums">
											{formatBytes(item.size)}
											<span className="ml-2 text-xs text-muted-foreground">
												{pct(item.size).toFixed(pct(item.size) < 10 ? 1 : 0)}%
											</span>
										</span>
									</div>
									<div className="h-1 overflow-hidden rounded-full bg-muted">
										<div
											className="h-full rounded-full"
											style={{
												width: `${pct(item.size)}%`,
												background: SHADES[i % SHADES.length],
											}}
										/>
									</div>
								</div>
								{canDelete && <DeleteAnimeDialog anime={item} />}
							</li>
						))
					)}
				</ol>
				{!isLoading && !isError && (
					<StoragePagination
						page={page}
						total={data?.total ?? 0}
						limit={limit}
						onPageChange={onPageChange}
						onLimitChange={onLimitChange}
					/>
				)}
			</div>
		</>
	);
}
