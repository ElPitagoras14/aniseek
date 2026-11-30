import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { type FormEvent, useMemo, useState } from "react";
import { toast } from "sonner";
import {
	downloadEpisode,
	downloadEpisodesBulk,
	refreshAnime,
} from "@/features/anime/api";
import { parseEpisodeRange } from "@/features/anime/lib/parse-episode-range";
import type { AnimeDetail } from "@/features/anime/types";
import { useToggleSaved } from "@/hooks/use-toggle-saved";

const errorToast = (fallback: string) => (error: unknown) => {
	const axiosError = error as AxiosError<{ message: string }>;
	toast.error(axiosError.response?.data?.message ?? fallback);
};

interface BulkVariables {
	episodes: number[];
	fromRange: boolean;
}

export function useAnimeActions(anime: AnimeDetail) {
	const queryClient = useQueryClient();
	const invalidate = () =>
		queryClient.invalidateQueries({ queryKey: ["animes", "detail", anime.id] });

	const saved = useToggleSaved({
		id: anime.id,
		title: anime.title,
		initialSaved: anime.isSaved,
	});

	const refreshMutation = useMutation({
		mutationFn: () => refreshAnime(anime.id),
		onSuccess: () => {
			invalidate();
			toast.success("Anime info updated");
		},
		onError: errorToast("Error"),
	});

	const [pendingEpisodes, setPendingEpisodes] = useState<Set<number>>(
		new Set(),
	);
	const episodeMutation = useMutation({
		mutationFn: (episodeNumber: number) =>
			downloadEpisode(anime.id, episodeNumber),
		onMutate: (n) => setPendingEpisodes((prev) => new Set(prev).add(n)),
		onSettled: (_data, _error, n) =>
			setPendingEpisodes((prev) => {
				const next = new Set(prev);
				next.delete(n);
				return next;
			}),
		onSuccess: (_data, n) => {
			toast.success(`Episode ${n} queued`);
			invalidate();
		},
		onError: errorToast("Download failed"),
	});

	const [rangeValue, setRangeValue] = useState("");
	const max = anime.episodes.length;
	const parsed = useMemo(
		() => parseEpisodeRange(rangeValue, max),
		[rangeValue, max],
	);

	const bulkMutation = useMutation({
		mutationFn: ({ episodes }: BulkVariables) =>
			downloadEpisodesBulk(anime.id, episodes),
		onSuccess: (result, { fromRange }) => {
			const ok = result.data.payload.items.filter((i) => i.success).length;
			toast.success(`${ok}/${result.data.payload.total} episodes queued`);
			if (fromRange) setRangeValue("");
			invalidate();
		},
		onError: errorToast("Download failed"),
	});

	const submitRange = (e: FormEvent) => {
		e.preventDefault();
		if (parsed.error) {
			toast.error(parsed.error);
			return;
		}
		bulkMutation.mutate({ episodes: parsed.episodes, fromRange: true });
	};

	// Episodes the current user does not have on disk yet.
	const missingEpisodes = useMemo(
		() => anime.episodes.filter((e) => !e.isUserDownloaded).map((e) => e.id),
		[anime.episodes],
	);

	return {
		isSaved: saved.isSaved,
		savePending: saved.isPending,
		toggleSave: saved.toggle,
		refresh: () => refreshMutation.mutate(),
		refreshPending: refreshMutation.isPending,
		downloadOne: (n: number) => episodeMutation.mutate(n),
		isEpisodePending: (n: number) => pendingEpisodes.has(n),
		missingCount: missingEpisodes.length,
		downloadMissing: () =>
			bulkMutation.mutate({ episodes: missingEpisodes, fromRange: false }),
		bulkPending: bulkMutation.isPending,
		range: {
			value: rangeValue,
			setValue: setRangeValue,
			// Only surface an error once the user has typed something.
			error: rangeValue.trim() ? parsed.error : null,
			submit: submitRange,
		},
	};
}

export type AnimeActions = ReturnType<typeof useAnimeActions>;
