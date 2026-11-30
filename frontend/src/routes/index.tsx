import { createFileRoute } from "@tanstack/react-router";
import { LandingCta } from "@/features/landing/components/landing-cta";
import { LandingFooter } from "@/features/landing/components/landing-footer";
import { LandingHero } from "@/features/landing/components/landing-hero";
import { LandingNavbar } from "@/features/landing/components/landing-navbar";
import { LandingStory } from "@/features/landing/components/landing-story";

export const Route = createFileRoute("/")({ component: LandingPage });

function LandingPage() {
	return (
		<div className="min-h-screen bg-background text-foreground flex flex-col">
			<LandingNavbar />
			<main className="flex-1">
				<LandingHero />
				<LandingStory />
				<LandingCta />
			</main>
			<LandingFooter />
		</div>
	);
}
