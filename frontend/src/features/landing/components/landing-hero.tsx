import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LANDING_HIGHLIGHTS } from "../data";
import { QueueMock } from "./landing-mocks";
import { Reveal, SelfHostButton, Wrap } from "./landing-primitives";

export function LandingHero() {
	return (
		<section className="relative overflow-hidden">
			<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_15%_0%,color-mix(in_oklab,var(--sidebar-primary)_16%,transparent),transparent)]" />
			<Wrap className="relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_1fr]">
				<div>
					<Reveal>
						<span className="inline-flex items-center gap-2 rounded-full border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
							<span className="size-1.5 rounded-full bg-emerald-400" />
							Self-hosted · Open source · Apache 2.0
						</span>
					</Reveal>
					<Reveal delay={60}>
						<h1 className="mt-6 text-balance text-5xl font-bold tracking-tight md:text-6xl">
							<span className="whitespace-nowrap">Find it.</span>{" "}
							<span className="whitespace-nowrap">Download it.</span>{" "}
							<span className="whitespace-nowrap text-sidebar-primary">
								Keep it.
							</span>
						</h1>
					</Reveal>
					<Reveal delay={120}>
						<p className="mt-6 max-w-xl text-lg text-muted-foreground">
							Search anime by title, download single episodes or whole seasons,
							and keep the files on your own server. No torrents, no indexers,
							no subscriptions.
						</p>
					</Reveal>
					<Reveal delay={180} className="mt-8 flex flex-wrap gap-3">
						<SelfHostButton />
						<Button asChild variant="outline" size="lg">
							<a href="#story">
								See how it works <ArrowRight className="ml-1 size-4" />
							</a>
						</Button>
					</Reveal>
					<Reveal delay={240}>
						<ul className="mt-8 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
							{LANDING_HIGHLIGHTS.map((t) => (
								<li key={t} className="flex items-center gap-2">
									<Check className="size-4 text-emerald-400" />
									{t}
								</li>
							))}
						</ul>
					</Reveal>
				</div>
				<Reveal delay={140}>
					<div className="relative">
						<div className="absolute -inset-6 -z-10 rounded-[2rem] bg-sidebar-primary/10 blur-3xl" />
						<QueueMock />
					</div>
				</Reveal>
			</Wrap>
		</section>
	);
}
