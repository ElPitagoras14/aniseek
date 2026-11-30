import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { LANDING_CHAPTERS } from "../data";
import {
	AgentMock,
	CalendarMock,
	EpisodePickerMock,
	QueueMock,
	SearchMock,
	StorageMock,
} from "./landing-mocks";
import { Reveal, Wrap } from "./landing-primitives";

// One visual per chapter in LANDING_CHAPTERS, same order.
const CHAPTER_VISUALS: (() => ReactNode)[] = [
	() => <SearchMock />,
	() => (
		<div className="space-y-4">
			<EpisodePickerMock />
			<QueueMock />
		</div>
	),
	() => (
		<div className="space-y-4">
			<CalendarMock />
			<StorageMock />
		</div>
	),
	() => <AgentMock />,
];

export function LandingStory() {
	const [active, setActive] = useState(0);
	const refs = useRef<(HTMLElement | null)[]>([]);

	useEffect(() => {
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (e.isIntersecting)
						setActive(Number((e.target as HTMLElement).dataset.i));
				}
			},
			{ rootMargin: "-42% 0px -42% 0px" },
		);
		for (const el of refs.current) if (el) io.observe(el);
		return () => io.disconnect();
	}, []);

	return (
		<section id="story" className="scroll-mt-16 border-t py-16 md:py-24">
			<Wrap>
				<Reveal>
					<h2 className="max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-4xl">
						From a title to a file on your disk
					</h2>
				</Reveal>
				<div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-20">
					<ol className="relative border-l pl-6 md:pl-8">
						{LANDING_CHAPTERS.map((c, i) => (
							<li
								key={c.title}
								ref={(el) => {
									refs.current[i] = el;
								}}
								data-i={i}
								className="relative pb-16 last:pb-0 lg:min-h-[62vh]"
							>
								<span
									className={cn(
										"absolute top-1.5 -left-[calc(1.5rem+5px)] size-2.5 rounded-full border-2 bg-background transition-colors duration-200 md:-left-[calc(2rem+5px)]",
										active === i
											? "border-sidebar-primary bg-sidebar-primary"
											: "border-border",
									)}
								/>
								<div
									className={cn(
										"transition-opacity duration-200 lg:opacity-40",
										active === i && "lg:opacity-100",
									)}
								>
									<p className="font-mono text-xs uppercase tracking-wider text-sidebar-primary">
										{String(i + 1).padStart(2, "0")} · {c.tag}
									</p>
									<h3 className="mt-3 text-balance text-2xl font-semibold tracking-tight md:text-3xl">
										{c.title}
									</h3>
									<p className="mt-3 max-w-md text-muted-foreground">
										{c.body}
									</p>
								</div>
								<div className="mt-6 lg:hidden">{CHAPTER_VISUALS[i]()}</div>
							</li>
						))}
					</ol>
					<div className="relative hidden lg:block">
						<div className="sticky top-24 h-[34rem]">
							{LANDING_CHAPTERS.map((c, i) => (
								<div
									key={c.title}
									className={cn(
										"absolute inset-x-0 top-0 transition-[opacity,transform] duration-200 ease-out",
										active === i
											? "translate-y-0 opacity-100"
											: "pointer-events-none translate-y-2 opacity-0",
									)}
								>
									{CHAPTER_VISUALS[i]()}
								</div>
							))}
						</div>
					</div>
				</div>
			</Wrap>
		</section>
	);
}
