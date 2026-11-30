import { HardDrive } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { StorageResponse } from "@/features/storage/types";
import { formatBytes } from "@/lib/format-bytes";
import { HomeEnter, HomeSectionError } from "./home-section";

interface HomeStorageProps {
	className?: string;
	data: StorageResponse | undefined;
	isLoading: boolean;
	isError: boolean;
	onRetry: () => void;
}

export function HomeStorage({
	className,
	data,
	isLoading,
	isError,
	onRetry,
}: HomeStorageProps) {
	const top3 = (data?.items ?? []).slice(0, 3);

	return (
		<HomeEnter i={2} className={className}>
			<Card className="gap-3">
				<div className="flex items-center justify-between gap-2 px-4">
					<div className="flex items-center gap-2">
						<HardDrive className="size-4 text-muted-foreground" />
						<h2 className="text-base font-medium">Storage</h2>
					</div>
					{isLoading ? (
						<Skeleton className="h-6 w-16" />
					) : isError ? null : (
						<span className="text-xl font-semibold tabular-nums">
							{formatBytes(data?.totalSize ?? 0)}
						</span>
					)}
				</div>
				<div className="px-4">
					{isError ? (
						<HomeSectionError
							message="Failed to load storage info."
							onRetry={onRetry}
						/>
					) : isLoading ? (
						<Skeleton className="h-4 w-full" />
					) : top3.length === 0 ? (
						<p className="text-sm text-muted-foreground">
							No storage used yet.
						</p>
					) : (
						<ul className="flex flex-col gap-2">
							{top3.map((item) => (
								<li
									key={item.id}
									className="flex items-center justify-between gap-3"
								>
									<span className="flex-1 truncate text-sm">{item.title}</span>
									<span className="shrink-0 text-xs text-muted-foreground tabular-nums">
										{formatBytes(item.size)}
									</span>
								</li>
							))}
						</ul>
					)}
				</div>
			</Card>
		</HomeEnter>
	);
}
