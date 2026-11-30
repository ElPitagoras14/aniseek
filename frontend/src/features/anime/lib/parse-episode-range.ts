export function parseEpisodeRange(
	input: string,
	max: number,
): { episodes: number[]; error: string | null } {
	const trimmed = input.trim();
	if (!trimmed) return { episodes: [], error: "Enter at least one episode." };

	const parts = trimmed
		.split(",")
		.map((p) => p.trim())
		.filter(Boolean);
	const set = new Set<number>();

	for (const part of parts) {
		if (part.includes("-")) {
			if ((part.match(/-/g) ?? []).length !== 1) {
				return { episodes: [], error: `Invalid range: "${part}".` };
			}
			const [startStr, endStr] = part.split("-");
			if (!startStr.trim() || !endStr.trim()) {
				return { episodes: [], error: `Invalid range: "${part}".` };
			}
			const start = Number(startStr);
			const end = Number(endStr);
			if (!Number.isInteger(start) || !Number.isInteger(end)) {
				return { episodes: [], error: `Invalid range: "${part}".` };
			}
			if (start > end) {
				return { episodes: [], error: `Range "${part}" is reversed.` };
			}
			if (start < 1 || end > max) {
				return {
					episodes: [],
					error: `Episodes must be between 1 and ${max}.`,
				};
			}
			for (let i = start; i <= end; i++) set.add(i);
		} else {
			const n = Number(part);
			if (!Number.isInteger(n)) {
				return { episodes: [], error: `Invalid episode: "${part}".` };
			}
			if (n < 1 || n > max) {
				return {
					episodes: [],
					error: `Episode ${n} is out of range (1-${max}).`,
				};
			}
			set.add(n);
		}
	}

	return { episodes: Array.from(set).sort((a, b) => a - b), error: null };
}
