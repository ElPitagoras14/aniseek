import { Link } from "@tanstack/react-router";
import type { RelatedInfo } from "@/features/anime/types";

function translateRelatedType(type: string): string {
	switch (type) {
		case "prequel":
			return "Prequel";
		case "sequel":
			return "Sequel";
		case "alternative":
			return "Alternative";
		case "spin_off":
			return "Spin-off";
		default:
			return type.charAt(0).toUpperCase() + type.slice(1);
	}
}

export function RelatedAnime({ related }: { related: RelatedInfo[] }) {
	if (related.length === 0) return null;

	return (
		<section className="mt-12 md:mt-16" aria-labelledby="anime-related">
			<h2
				id="anime-related"
				className="mb-4 text-lg font-semibold tracking-tight"
			>
				Related Anime
			</h2>
			<ul className="flex flex-wrap gap-3">
				{related.map((item) => (
					<li key={item.id}>
						<Link
							to="/anime/$slug"
							params={{ slug: item.id }}
							className="flex flex-col gap-1 rounded-lg border bg-card/80 px-4 py-3 text-sm transition-colors hover:bg-accent"
						>
							<span className="text-xs uppercase tracking-wide text-muted-foreground">
								{translateRelatedType(item.type)}
							</span>
							<span className="font-medium">{item.title}</span>
						</Link>
					</li>
				))}
			</ul>
		</section>
	);
}
