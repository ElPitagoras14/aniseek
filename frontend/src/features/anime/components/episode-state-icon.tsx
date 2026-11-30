import { CircleCheck, CircleDashed, UserRoundCheck } from "lucide-react";
import type { EpisodeInfo } from "@/features/anime/types";
import { cn } from "@/lib/utils";

function episodeState(ep: EpisodeInfo): {
	key: "mine" | "other" | "none";
	label: string;
} {
	if (ep.isUserDownloaded) return { key: "mine", label: "Downloaded by me" };
	if (ep.isGlobalDownloaded)
		return { key: "other", label: "Downloaded by another user" };
	return { key: "none", label: "Not downloaded" };
}

/** Icon + shape differ per state so it never relies on colour alone. */
export function EpisodeStateIcon({
	ep,
	className,
}: {
	ep: EpisodeInfo;
	className?: string;
}) {
	const { key, label } = episodeState(ep);
	const Icon =
		key === "mine"
			? CircleCheck
			: key === "other"
				? UserRoundCheck
				: CircleDashed;
	return (
		<span role="img" aria-label={label} title={label} className="inline-flex">
			<Icon
				className={cn(
					"size-5",
					key === "mine" && "text-emerald-500",
					key === "other" && "text-sky-500",
					key === "none" && "text-muted-foreground/60",
					className,
				)}
			/>
		</span>
	);
}
