import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { animeDetailQueryOptions } from "@/features/anime/api";
import { AnimeDetailSkeleton } from "@/features/anime/components/anime-detail-skeleton";
import { AnimeDetailView } from "@/features/anime/components/anime-detail-view";

export const Route = createFileRoute("/_app/anime/$slug")({
	component: AnimeDetailPage,
});

function AnimeDetailPage() {
	const { slug } = Route.useParams();
	const {
		data: anime,
		isLoading,
		isError,
		error,
	} = useQuery(animeDetailQueryOptions(slug));

	if (isLoading) {
		return <AnimeDetailSkeleton />;
	}

	if (isError || !anime) {
		return (
			<div className="px-8 py-6 md:px-12 md:py-8">
				<p className="text-sm text-destructive">
					{error instanceof Error ? error.message : "Failed to load anime."}
				</p>
			</div>
		);
	}

	return <AnimeDetailView anime={anime} />;
}
