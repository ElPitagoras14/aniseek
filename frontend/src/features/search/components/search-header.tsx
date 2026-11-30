interface SearchHeaderProps {
	query: string;
	count: number | undefined;
	isLoading: boolean;
	isError: boolean;
}

export function SearchHeader({
	query,
	count,
	isLoading,
	isError,
}: SearchHeaderProps) {
	const subtitle = (() => {
		if (!query) return "Search among thousands of animes";
		if (isLoading) return "Searching...";
		if (isError) return "Search could not be completed";
		if (!count) return `No results for "${query}"`;
		return `${count} anime${count !== 1 ? "s" : ""} found`;
	})();

	return (
		<div className="flex flex-col gap-1">
			<h1 className="text-2xl font-semibold">Search</h1>
			<p className="text-sm text-muted-foreground" aria-live="polite">
				{subtitle}
			</p>
		</div>
	);
}
