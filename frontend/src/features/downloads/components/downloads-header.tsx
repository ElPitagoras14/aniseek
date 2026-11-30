interface DownloadsHeaderProps {
	count: number | undefined;
	isLoading: boolean;
	searching?: boolean;
}

// Same pattern as SavedHeader: title and subtitle stacked.
export function DownloadsHeader({
	count,
	isLoading,
	searching = false,
}: DownloadsHeaderProps) {
	const subtitle = (() => {
		if (isLoading) return "Loading your downloads...";
		if (count === undefined) return "Episodes you have downloaded";
		if (count === 0) {
			return searching ? "No downloads match your search" : "No downloads yet";
		}
		return `${count} episode${count !== 1 ? "s" : ""}`;
	})();

	return (
		<div className="flex flex-col gap-1">
			<h1 className="text-2xl font-semibold">Downloads</h1>
			<p className="text-sm text-muted-foreground">{subtitle}</p>
		</div>
	);
}
