export function formatLastScraped(iso: string | null): string {
	if (!iso) return "Never updated";

	const date = new Date(iso);
	const diffMs = Date.now() - date.getTime();
	const diffDays = diffMs / (1000 * 60 * 60 * 24);

	if (diffDays < 7) {
		const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
		const diffSeconds = Math.round(diffMs / 1000);
		const diffMinutes = Math.round(diffMs / (1000 * 60));
		const diffHours = Math.round(diffMs / (1000 * 60 * 60));

		if (diffSeconds < 60)
			return `Updated ${rtf.format(-diffSeconds, "second")}`;
		if (diffMinutes < 60)
			return `Updated ${rtf.format(-diffMinutes, "minute")}`;
		if (diffHours < 24) return `Updated ${rtf.format(-diffHours, "hour")}`;
		return `Updated ${rtf.format(-Math.round(diffDays), "day")}`;
	}

	return `Updated ${new Intl.DateTimeFormat("en", {
		dateStyle: "medium",
		timeStyle: "short",
	}).format(date)}`;
}
