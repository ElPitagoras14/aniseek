import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { DownloadProgress } from "../hooks/use-download-progress";
import type { DownloadStatus } from "../types";

interface DownloadStatusLabelProps {
	status: DownloadStatus;
	progress?: DownloadProgress;
	className?: string;
}

export function ProgressBar({
	pct,
	className,
}: {
	pct: number;
	className?: string;
}) {
	return (
		<div
			role="progressbar"
			aria-valuenow={Math.round(pct)}
			aria-valuemin={0}
			aria-valuemax={100}
			className={cn("h-1.5 overflow-hidden rounded-full bg-muted", className)}
		>
			<div
				className="h-full rounded-full bg-sidebar-primary transition-[width] duration-1000 ease-linear"
				style={{ width: `${pct}%` }}
			/>
		</div>
	);
}

function Dot({
	tone,
	children,
	className,
}: {
	tone: "primary" | "destructive" | "muted";
	children: ReactNode;
	className?: string;
}) {
	return (
		<span
			className={cn(
				"inline-flex items-center gap-2 text-sm",
				tone === "destructive" ? "text-destructive" : "text-foreground",
				className,
			)}
		>
			<span
				aria-hidden="true"
				className={cn(
					"size-1.5 shrink-0 rounded-full",
					tone === "primary" && "bg-sidebar-primary",
					tone === "destructive" && "bg-destructive",
					tone === "muted" && "bg-muted-foreground",
				)}
			/>
			{children}
		</span>
	);
}

// One label per download state. The live (SSE) state wins over the stored one.
export function DownloadStatusLabel({
	status,
	progress,
	className,
}: DownloadStatusLabelProps) {
	const live = progress?.state ?? status;
	const meta = progress?.meta ?? {};

	switch (live) {
		case "DOWNLOADING": {
			const pct = Math.min(100, Math.max(0, meta.progress ?? 0));
			return (
				<div className={cn("flex w-full items-center gap-2", className)}>
					<ProgressBar pct={pct} className="flex-1" />
					<span className="w-9 shrink-0 text-right text-xs tabular-nums text-muted-foreground">
						{pct.toFixed(0)}%
					</span>
				</div>
			);
		}

		case "GETTING-LINK":
			return (
				<Dot tone="primary" className={className}>
					Looking for link…
				</Dot>
			);

		case "RETRYING": {
			const attempt = meta.retry_count;
			const total = meta.max_retries;
			return (
				<Dot tone="primary" className={className}>
					{attempt && total ? `Retry ${attempt}/${total}` : "Retrying"}
				</Dot>
			);
		}

		case "FAILED":
			return (
				<Dot tone="destructive" className={className}>
					Failed
				</Dot>
			);

		case "SUCCESS":
			return (
				<span
					className={cn(
						"inline-flex items-center gap-1.5 text-sm text-muted-foreground",
						className,
					)}
				>
					<Check className="size-3.5" />
					Downloaded
				</span>
			);

		default:
			return (
				<Dot tone="muted" className={className}>
					Queued
				</Dot>
			);
	}
}
