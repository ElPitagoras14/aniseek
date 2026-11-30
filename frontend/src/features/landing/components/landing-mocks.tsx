import {
	ArrowDownToLine,
	Bookmark,
	Check,
	RotateCw,
	Search,
	Sparkles,
	X,
} from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "./landing-primitives";

// Illustrative product mock-ups built from the shipped UI patterns. Sample titles only. Decorative only (aria-hidden).

export function MockWindow({
	title,
	children,
	className,
}: {
	title: string;
	children: ReactNode;
	className?: string;
}) {
	return (
		<div
			aria-hidden="true"
			className={cn(
				"overflow-hidden rounded-xl border bg-card text-card-foreground shadow-lg shadow-black/20",
				className,
			)}
		>
			<div className="flex items-center justify-between border-b px-4 py-2.5">
				<span className="text-xs font-medium">{title}</span>
				<span className="text-[10px] uppercase tracking-wider text-muted-foreground">
					Illustration
				</span>
			</div>
			<div className="p-4">{children}</div>
		</div>
	);
}

const POSTERS = [
	"from-sky-500/60 to-indigo-600/60",
	"from-emerald-500/60 to-teal-700/60",
	"from-amber-500/60 to-rose-600/60",
];

function Poster({ i, className }: { i: number; className?: string }) {
	return (
		<div
			className={cn(
				"shrink-0 rounded-md bg-gradient-to-br",
				POSTERS[i % POSTERS.length],
				className,
			)}
		/>
	);
}

export function SearchMock({ saved = false }: { saved?: boolean }) {
	const rows = [
		{
			t: "Frieren: Beyond Journey's End",
			g: "Adventure · Fantasy · Drama",
			s: true,
		},
		{ t: "Dungeon Meshi", g: "Adventure · Comedy · Fantasy", s: true },
		{ t: "Kaiju No. 8", g: "Action · Sci-Fi", s: false },
	].filter((r) => (saved ? r.s : true));
	return (
		<MockWindow title={saved ? "Saved" : "Search"}>
			{!saved && (
				<div className="mb-3 flex items-center gap-2 rounded-lg border bg-background px-3 py-2 text-sm">
					<Search className="size-4 text-muted-foreground" />
					<span>fri</span>
					<span className="landing-blink h-4 w-px bg-foreground" />
				</div>
			)}
			<ul className="space-y-2">
				{rows.map((r, i) => (
					<li
						key={r.t}
						className={cn(
							"flex items-center gap-3 rounded-lg border p-2",
							i === 0 && "bg-muted/50",
						)}
					>
						<Poster i={i} className="h-14 w-10" />
						<div className="min-w-0 flex-1">
							<p className="truncate text-sm font-medium">{r.t}</p>
							<p className="truncate text-xs text-muted-foreground">{r.g}</p>
						</div>
						<Bookmark
							className={cn(
								"size-4 shrink-0",
								r.s
									? "fill-sidebar-primary text-sidebar-primary"
									: "text-muted-foreground",
							)}
						/>
					</li>
				))}
			</ul>
		</MockWindow>
	);
}

export function EpisodePickerMock() {
	const reduced = useReducedMotion();
	const [n, setN] = useState(8);
	useEffect(() => {
		if (reduced) {
			setN(8);
			return;
		}
		let cur = 1;
		setN(1);
		const id = setInterval(() => {
			cur = cur >= 11 ? 1 : cur + 1;
			setN(cur);
		}, 260);
		return () => clearInterval(id);
	}, [reduced]);
	return (
		<MockWindow title="Episodes">
			<div className="grid grid-cols-6 gap-2">
				{Array.from({ length: 12 }, (_, i) => i + 1).map((e) => (
					<div
						key={e}
						className={cn(
							"flex h-9 items-center justify-center rounded-md border text-xs tabular-nums transition-colors duration-150",
							e <= n
								? "border-sidebar-primary/50 bg-sidebar-primary/20 text-foreground"
								: "text-muted-foreground",
						)}
					>
						{e}
					</div>
				))}
			</div>
			<div className="mt-4 flex items-center justify-between gap-3">
				<span className="text-xs text-muted-foreground">
					One episode, a range or the whole season
				</span>
				<span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-sidebar-primary px-3 py-1.5 text-xs font-medium text-sidebar-primary-foreground">
					<ArrowDownToLine className="size-3.5" />
					Download {n}
				</span>
			</div>
		</MockWindow>
	);
}

export function QueueMock() {
	const reduced = useReducedMotion();
	const [p, setP] = useState(62);
	useEffect(() => {
		if (reduced) {
			setP(62);
			return;
		}
		let cur = 8;
		setP(cur);
		const id = setInterval(() => {
			cur = cur >= 100 ? 0 : Math.min(100, cur + 2);
			setP(cur);
		}, 110);
		return () => clearInterval(id);
	}, [reduced]);
	const row = "flex items-center gap-3 rounded-lg border p-2.5";
	return (
		<MockWindow title="Downloads">
			<ul className="space-y-2">
				<li className={row}>
					<ArrowDownToLine className="size-4 shrink-0 text-sky-400" />
					<div className="min-w-0 flex-1">
						<div className="flex justify-between gap-2 text-sm">
							<span className="truncate">Frieren · Episode 14</span>
							<span className="tabular-nums text-muted-foreground">{p}%</span>
						</div>
						<div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
							<div
								className="h-full w-full origin-left rounded-full bg-sky-400 transition-transform duration-100 ease-linear"
								style={{ transform: `scaleX(${p / 100})` }}
							/>
						</div>
					</div>
				</li>
				<li className={row}>
					<span className="size-4 shrink-0 rounded-full border-2 border-dashed border-muted-foreground/60" />
					<span className="flex-1 truncate text-sm text-muted-foreground">
						Frieren · Episode 15
					</span>
					<span className="text-xs text-muted-foreground">Queued</span>
				</li>
				<li className={row}>
					<Check className="size-4 shrink-0 text-emerald-400" />
					<span className="flex-1 truncate text-sm">
						Dungeon Meshi · Episode 7
					</span>
					<span className="text-xs text-emerald-400">Done</span>
				</li>
				<li className={row}>
					<X className="size-4 shrink-0 text-destructive" />
					<span className="flex-1 truncate text-sm">
						Dungeon Meshi · Episode 8
					</span>
					<span className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs">
						<RotateCw className="size-3" /> Retry
					</span>
				</li>
			</ul>
		</MockWindow>
	);
}

export function CalendarMock() {
	const days: { d: string; items: string[] }[] = [
		{ d: "Mon", items: [] },
		{ d: "Tue", items: ["Kaiju No. 8"] },
		{ d: "Wed", items: [] },
		{ d: "Thu", items: ["Frieren", "Dungeon Meshi"] },
		{ d: "Fri", items: [] },
		{ d: "Sat", items: ["Saved show"] },
		{ d: "Sun", items: [] },
	];
	return (
		<MockWindow title="Airing calendar">
			<ul className="space-y-2 sm:hidden">
				{days
					.filter((c) => c.items.length > 0)
					.map((c) => (
						<li key={c.d} className="flex items-start gap-3">
							<span className="w-8 pt-1 text-[10px] uppercase tracking-wider text-muted-foreground">
								{c.d}
							</span>
							<div className="flex flex-1 flex-wrap gap-1.5">
								{c.items.map((it, i) => (
									<span
										key={it}
										className={cn(
											"rounded px-2 py-1 text-xs",
											i % 2 ? "bg-amber-500/25" : "bg-sidebar-primary/25",
										)}
									>
										{it}
									</span>
								))}
							</div>
						</li>
					))}
			</ul>
			<div className="hidden grid-cols-7 gap-1.5 sm:grid">
				{days.map((c) => (
					<div key={c.d} className="min-w-0">
						<p className="mb-1.5 text-center text-[10px] uppercase tracking-wider text-muted-foreground">
							{c.d}
						</p>
						<div className="flex min-h-20 flex-col gap-1 rounded-md border bg-background/50 p-1">
							{c.items.map((it, i) => (
								<div
									key={it}
									className={cn(
										"truncate rounded px-1 py-0.5 text-[10px]",
										i % 2 ? "bg-amber-500/25" : "bg-sidebar-primary/25",
									)}
								>
									{it}
								</div>
							))}
						</div>
					</div>
				))}
			</div>
		</MockWindow>
	);
}

export function StorageMock() {
	const rows = [
		{ t: "Dungeon Meshi", w: 78, s: "Episodes 1–24" },
		{ t: "Frieren", w: 52, s: "Episodes 1–14" },
		{ t: "Kaiju No. 8", w: 22, s: "Episodes 1–3" },
	];
	return (
		<MockWindow title="Storage">
			<ul className="space-y-3">
				{rows.map((r) => (
					<li key={r.t}>
						<div className="flex items-baseline justify-between gap-2 text-sm">
							<span className="truncate">{r.t}</span>
							<span className="text-xs text-muted-foreground">{r.s}</span>
						</div>
						<div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
							<div
								className="h-full rounded-full bg-violet-400"
								style={{ width: `${r.w}%` }}
							/>
						</div>
					</li>
				))}
			</ul>
			<p className="mt-4 text-xs text-muted-foreground">
				Delete a whole series or single episodes to free the space.
			</p>
		</MockWindow>
	);
}

const AGENT_STEPS = [
	"Searched “Dungeon Meshi”",
	"Saved it to your list",
	"Queued the whole season",
];

export function AgentMock() {
	const reduced = useReducedMotion();
	const [n, setN] = useState(AGENT_STEPS.length);
	useEffect(() => {
		if (reduced) {
			setN(AGENT_STEPS.length);
			return;
		}
		let cur = 0;
		setN(0);
		const id = setInterval(() => {
			cur = cur >= AGENT_STEPS.length + 2 ? 0 : cur + 1;
			setN(Math.min(cur, AGENT_STEPS.length));
		}, 900);
		return () => clearInterval(id);
	}, [reduced]);
	return (
		<MockWindow title="AI agent">
			<div className="ml-auto w-fit max-w-[85%] rounded-xl rounded-br-sm bg-muted px-3 py-2 text-sm">
				Save Dungeon Meshi and download the first season.
			</div>
			<ul className="mt-3 space-y-1.5">
				{AGENT_STEPS.map((s, i) => (
					<li
						key={s}
						className={cn(
							"flex items-center gap-2 text-sm transition-opacity duration-200",
							i < n ? "opacity-100" : "opacity-0",
						)}
					>
						<Check className="size-4 text-emerald-400" />
						{s}
					</li>
				))}
			</ul>
			<div className="mt-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] text-muted-foreground">
				<Sparkles className="size-3" /> Acting with your API key and your role
			</div>
		</MockWindow>
	);
}
