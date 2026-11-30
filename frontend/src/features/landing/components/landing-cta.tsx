import { cn } from "@/lib/utils";
import { LANDING_COMPOSE_STEPS } from "../data";
import { Reveal, SelfHostButton, Wrap } from "./landing-primitives";

export function LandingCta() {
	return (
		<section id="run" className="scroll-mt-16 border-t py-16 md:py-24">
			<Wrap>
				<Reveal>
					<div className="overflow-hidden rounded-2xl border bg-card">
						<div className="grid gap-10 p-8 md:p-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
							<div>
								<h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
									Run it on your own server
								</h2>
								<p className="mt-4 max-w-md text-muted-foreground">
									AniSeek is free and open source under the Apache 2.0 license.
									Three steps and it's on your home server, NAS or VPS.
								</p>
								<div className="mt-8">
									<SelfHostButton />
								</div>
							</div>
							<ol className="space-y-3">
								{LANDING_COMPOSE_STEPS.map((text, i) => (
									<li
										key={text}
										className="flex items-center gap-4 rounded-lg border bg-background px-4 py-3"
									>
										<span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sidebar-primary/20 text-sm font-semibold text-sidebar-primary">
											{i + 1}
										</span>
										<span
											className={cn(
												"text-sm",
												i === LANDING_COMPOSE_STEPS.length - 1 &&
													"font-mono text-foreground",
											)}
										>
											{text}
										</span>
									</li>
								))}
							</ol>
						</div>
					</div>
				</Reveal>
			</Wrap>
		</section>
	);
}
