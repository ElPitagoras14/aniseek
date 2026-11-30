import { ArrowDown, ArrowUp, Download, Loader2 } from "lucide-react";
import { useId } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { AnimeActions } from "@/features/anime/hooks/use-anime-actions";
import { cn } from "@/lib/utils";

interface EpisodesRangeFormProps {
	maxEpisode: number;
	actions: AnimeActions;
	sortOrder: "asc" | "desc";
	onToggleSort: () => void;
	className?: string;
}

export function EpisodesRangeForm({
	maxEpisode,
	actions,
	sortOrder,
	onToggleSort,
	className,
}: EpisodesRangeFormProps) {
	const id = useId();
	const { range } = actions;
	const sortLabel = sortOrder === "asc" ? "Sort descending" : "Sort ascending";

	return (
		<form
			onSubmit={range.submit}
			className={cn("flex items-start gap-2", className)}
		>
			<div className="min-w-0 flex-1">
				<label htmlFor={id} className="sr-only">
					Episodes to download
				</label>
				<Input
					id={id}
					value={range.value}
					onChange={(e) => range.setValue(e.target.value)}
					placeholder="e.g. 1-3, 5, 7-9"
					autoComplete="off"
					aria-invalid={range.error ? true : undefined}
					aria-describedby={`${id}-hint`}
					className="h-9"
				/>
				<p
					id={`${id}-hint`}
					className={cn(
						"mt-1.5 min-h-4 text-xs",
						range.error ? "text-destructive" : "text-muted-foreground",
					)}
				>
					{range.error ?? `Single episodes or ranges, 1–${maxEpisode}`}
				</p>
			</div>
			<Button
				type="button"
				variant="outline"
				size="icon-lg"
				onClick={onToggleSort}
				aria-label={sortLabel}
				title={sortLabel}
			>
				{sortOrder === "asc" ? (
					<ArrowUp className="size-4" />
				) : (
					<ArrowDown className="size-4" />
				)}
			</Button>
			<Button type="submit" size="lg" disabled={actions.bulkPending}>
				{actions.bulkPending ? (
					<Loader2 className="size-4 animate-spin" />
				) : (
					<Download className="size-4" />
				)}
				Download
			</Button>
		</form>
	);
}
