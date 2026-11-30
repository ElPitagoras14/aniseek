import { useAnimeActions } from "@/features/anime/hooks/use-anime-actions";
import type { AnimeDetail } from "@/features/anime/types";
import { AnimeHero } from "./anime-hero";
import { EpisodesSection } from "./episodes-section";
import { RelatedAnime } from "./related-anime";

export function AnimeDetailView({ anime }: { anime: AnimeDetail }) {
	const actions = useAnimeActions(anime);

	return (
		<div className="relative isolate">
			{/* Ambient backdrop made from the poster itself */}
			<div
				aria-hidden
				className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem] overflow-hidden"
			>
				<img
					src={anime.poster}
					alt=""
					className="size-full scale-125 object-cover opacity-35 blur-3xl"
				/>
				<div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/70 to-background" />
			</div>

			<div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 md:px-10 md:pt-10">
				<AnimeHero anime={anime} actions={actions} />

				<section className="mt-8 flex flex-col gap-5 md:mt-12">
					<p className="whitespace-pre-line text-base leading-relaxed text-foreground/85 md:text-lg">
						{anime.description.replace(/\\n/g, "\n")}
					</p>
					{anime.genres.length > 0 && (
						<ul className="flex flex-wrap gap-2" aria-label="Genres">
							{anime.genres.map((genre) => (
								<li
									key={genre}
									className="rounded-full border px-3 py-1 text-sm text-muted-foreground"
								>
									{genre}
								</li>
							))}
						</ul>
					)}
				</section>

				<EpisodesSection episodes={anime.episodes} actions={actions} />
				<RelatedAnime related={anime.relatedInfo} />
			</div>
		</div>
	);
}
