import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { LandingLogo } from "./landing-logo";
import { Wrap } from "./landing-primitives";

const LINKS = [
	{ href: "#story", label: "How it works" },
	{ href: "#run", label: "Self-host" },
];

export function LandingNavbar() {
	return (
		<header className="sticky top-0 z-20 border-b bg-background/80 backdrop-blur-sm">
			<Wrap className="flex h-16 items-center justify-between">
				<LandingLogo showVersion />
				<div className="flex items-center gap-1">
					<nav className="hidden items-center gap-1 sm:flex" aria-label="Page">
						{LINKS.map((l) => (
							<Button key={l.href} asChild variant="ghost" size="lg">
								<a href={l.href}>{l.label}</a>
							</Button>
						))}
					</nav>
					<Button asChild variant="ghost" size="lg">
						<Link to="/login">Sign in</Link>
					</Button>
				</div>
			</Wrap>
		</header>
	);
}
