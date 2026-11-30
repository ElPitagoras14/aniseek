import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { StickyToolbar } from "@/components/sticky-toolbar";
import { searchAnimes } from "@/features/search/api";
import { SearchForm } from "@/features/search/components/search-form";
import { SearchHeader } from "@/features/search/components/search-header";
import { SearchResults } from "@/features/search/components/search-results";

export const Route = createFileRoute("/_app/search")({
	validateSearch: (search): { query: string } => ({
		query: typeof search.query === "string" ? search.query : "",
	}),
	component: SearchPage,
});

function SearchPage() {
	const { query } = Route.useSearch();
	const navigate = Route.useNavigate();

	const { data, isLoading, isError, error } = useQuery({
		queryKey: ["animes", "search", query] as const,
		queryFn: searchAnimes,
		enabled: query.trim().length > 0,
		staleTime: 60_000,
	});

	return (
		<div className="flex flex-col">
			<StickyToolbar className="flex flex-col gap-3">
				<SearchHeader
					query={query}
					count={data?.length}
					isLoading={isLoading}
					isError={isError}
				/>
				<SearchForm
					defaultValue={query}
					onSubmit={(q) => navigate({ search: { query: q } })}
				/>
			</StickyToolbar>
			<div className="p-4 md:p-6">
				<SearchResults
					query={query}
					data={data}
					isLoading={isLoading}
					isError={isError}
					error={error}
				/>
			</div>
		</div>
	);
}
