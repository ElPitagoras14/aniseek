import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

const LIMIT_OPTIONS = [5, 10, 20, 50] as const;

interface DownloadsPaginationProps {
	page: number;
	total: number;
	limit: number;
	onPageChange: (page: number) => void;
	onLimitChange: (limit: number) => void;
}

export function DownloadsPagination({
	page,
	total,
	limit,
	onPageChange,
	onLimitChange,
}: DownloadsPaginationProps) {
	const totalPages = Math.max(1, Math.ceil(total / limit));

	return (
		<div className="flex flex-wrap items-center justify-end gap-x-3 gap-y-2">
			<div className="flex items-center gap-2">
				<span className="text-sm text-muted-foreground">Rows per page</span>
				<Select
					value={String(limit)}
					onValueChange={(v) => onLimitChange(Number(v))}
				>
					<SelectTrigger className="w-[72px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{LIMIT_OPTIONS.map((o) => (
							<SelectItem key={o} value={String(o)}>
								{o}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>
			<span className="text-sm tabular-nums text-muted-foreground">
				Page {page} of {totalPages}
			</span>
			<div className="flex gap-1">
				<Button
					variant="outline"
					size="icon"
					aria-label="Previous page"
					onClick={() => onPageChange(page - 1)}
					disabled={page <= 1}
				>
					<ChevronLeft />
				</Button>
				<Button
					variant="outline"
					size="icon"
					aria-label="Next page"
					onClick={() => onPageChange(page + 1)}
					disabled={page >= totalPages}
				>
					<ChevronRight />
				</Button>
			</div>
		</div>
	);
}
