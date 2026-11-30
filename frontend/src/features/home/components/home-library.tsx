import { Bookmark, CalendarClock, Download } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { HomeEnter } from "./home-section";

interface HomeLibraryProps {
	className?: string;
	downloadedEpisodes: number | undefined;
	savedAnimes: number | undefined;
	inEmissionAnimes: number | undefined;
	isLoading: boolean;
	isError: boolean;
}

export function HomeLibrary({
	className,
	downloadedEpisodes,
	savedAnimes,
	inEmissionAnimes,
	isLoading,
	isError,
}: HomeLibraryProps) {
	const rows = [
		{
			label: "Downloaded episodes",
			value: downloadedEpisodes,
			Icon: Download,
			tone: "text-sky-500",
		},
		{
			label: "Saved animes",
			value: savedAnimes,
			Icon: Bookmark,
			tone: "text-emerald-500",
		},
		{
			label: "In emission",
			value: inEmissionAnimes,
			Icon: CalendarClock,
			tone: "text-amber-500",
		},
	];

	return (
		<HomeEnter i={1} className={className}>
			<Card className="gap-0 py-0">
				<dl className="grid grid-cols-3 divide-x divide-border lg:grid-cols-1 lg:divide-x-0 lg:divide-y">
					{rows.map(({ label, value, Icon, tone }) => (
						<div
							key={label}
							className="flex min-w-0 flex-col gap-1.5 p-3 lg:flex-row lg:items-center lg:justify-between lg:px-4 lg:py-3.5"
						>
							<dt className="flex items-start gap-1.5 text-xs text-muted-foreground lg:items-center lg:gap-2 lg:text-sm">
								<Icon
									className={cn("mt-px size-3.5 shrink-0 lg:size-4", tone)}
								/>
								<span className="leading-tight">{label}</span>
							</dt>
							<dd>
								{isError ? (
									<span className="text-sm text-destructive">—</span>
								) : isLoading ? (
									<Skeleton className="h-8 w-12" />
								) : (
									<span className="text-2xl font-semibold tabular-nums">
										{value ?? 0}
									</span>
								)}
							</dd>
						</div>
					))}
				</dl>
			</Card>
		</HomeEnter>
	);
}
