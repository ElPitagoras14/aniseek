import { Bot } from "lucide-react";
import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { isAuthEnabled } from "@/config";
import { ApiKeySection } from "./api-key-section";
import { McpConnection } from "./mcp-connection";
import { PasswordSection } from "./password-section";
import { ProfileHeader } from "./profile-header";
import { UsernameSection } from "./username-section";

// AI agents is the main task, so it takes the wide column; identity, username
// and password sit in a side rail. On mobile the rail comes first.
export function ProfilePage() {
	// /profile#ai-agents (linked from Instance Settings) lands on the card.
	useEffect(() => {
		const id = window.location.hash.slice(1);
		if (id) document.getElementById(id)?.scrollIntoView();
	}, []);

	return (
		<div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 md:p-6 lg:p-8">
			<div>
				<h1 className="text-2xl font-bold">Profile</h1>
				<p className="text-sm text-muted-foreground">
					Manage your account settings and security
				</p>
			</div>

			<div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
				<Card id="ai-agents" className="order-2 scroll-mt-6 lg:order-none">
					<CardContent className="flex flex-col gap-5 p-4 sm:p-6">
						<div className="flex items-start gap-3">
							<Bot className="mt-1 size-5 shrink-0 text-primary" />
							<div>
								<h2 className="text-lg font-semibold">AI agents</h2>
								<p className="text-sm text-muted-foreground">
									Connect AI agents over MCP. They act as you, with your current
									role's permissions.
								</p>
							</div>
						</div>
						<McpConnection apiKey={<ApiKeySection />} />
					</CardContent>
				</Card>

				<Card
					id="account"
					className="order-1 lg:order-none lg:col-start-2 lg:row-start-1"
				>
					<CardContent className="flex flex-col gap-5 p-4 sm:p-5">
						<ProfileHeader />
						<div className="flex flex-col gap-1.5 border-t pt-4">
							<Label htmlFor="username">Username</Label>
							<UsernameSection />
						</div>
						{/* Single-user mode has no login, so a password would be unused. */}
						{isAuthEnabled && (
							<div id="security" className="flex flex-col gap-3 border-t pt-4">
								<div>
									<h2 className="text-sm font-semibold">Security</h2>
									<p className="text-xs text-muted-foreground">
										Change your password
									</p>
								</div>
								<PasswordSection />
							</div>
						)}
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
