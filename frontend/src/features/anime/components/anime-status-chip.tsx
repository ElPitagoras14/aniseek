import type { AnimeDetail } from "@/features/anime/types";
import { cn } from "@/lib/utils";

export function AnimeStatusChip({
	anime,
	className,
}: {
	anime: AnimeDetail;
	className?: string;
}) {
	return anime.isFinished ? (
		<span
			className={cn(
				"inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground",
				className,
			)}
		>
			Finished
		</span>
	) : (
		<span
			className={cn(
				"inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-400",
				className,
			)}
		>
			<span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
			In Emission
			{anime.weekDay ? (
				<span className="text-emerald-400/70">· {anime.weekDay}</span>
			) : null}
		</span>
	);
}
