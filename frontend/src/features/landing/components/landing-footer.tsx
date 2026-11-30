import { LandingLogo } from "./landing-logo";
import { Wrap } from "./landing-primitives";

export function LandingFooter() {
	return (
		<footer className="border-t">
			<Wrap className="flex flex-col gap-6 py-8 sm:flex-row sm:items-start sm:justify-between">
				<div className="flex flex-col gap-2">
					<LandingLogo />
					<p className="max-w-sm text-xs text-muted-foreground">
						Educational purposes only. Respect the terms of the sites you fetch
						from.
					</p>
				</div>
				<div className="flex flex-col gap-1 sm:items-end">
					<p className="text-xs text-muted-foreground">
						Open source, Apache License 2.0
					</p>
					<p className="text-xs text-muted-foreground">&copy; 2026 AniSeek</p>
					<p className="text-xs text-muted-foreground">
						Created with ❤️ by{" "}
						<a
							href="https://github.com/ElPitagoras14"
							target="_blank"
							rel="noreferrer"
							className="font-medium text-foreground underline-offset-4 hover:underline"
						>
							ElPitagoras14
						</a>
					</p>
				</div>
			</Wrap>
		</footer>
	);
}
