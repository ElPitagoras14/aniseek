export function formatRelative(iso: string | null): string {
	if (!iso) return "";
	const date = new Date(iso);
	const diffMs = Date.now() - date.getTime();
	const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
	const sec = Math.round(diffMs / 1000);
	const min = Math.round(diffMs / 60_000);
	const hr = Math.round(diffMs / 3_600_000);
	const day = Math.round(diffMs / 86_400_000);
	if (Math.abs(sec) < 60) return rtf.format(-sec, "second");
	if (Math.abs(min) < 60) return rtf.format(-min, "minute");
	if (Math.abs(hr) < 24) return rtf.format(-hr, "hour");
	if (Math.abs(day) < 30) return rtf.format(-day, "day");
	return new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(date);
}
