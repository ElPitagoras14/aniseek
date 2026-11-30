import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { CopyButton } from "@/components/copy-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { mcpStatusQueryOptions } from "@/features/access/api";
import { useHasRole } from "@/features/access/hooks/use-current-user";
import {
	claudeCodeCommand,
	MCP_DOCS_URL,
	MCP_ENDPOINT,
} from "@/features/access/lib/mcp";
import { cn } from "@/lib/utils";

const COMMAND = claudeCodeCommand();

function Step({
	n,
	title,
	children,
	dimmed,
}: {
	n: number;
	title: string;
	children: ReactNode;
	dimmed?: boolean;
}) {
	return (
		<li className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3">
			<span
				aria-hidden="true"
				className="flex size-7 items-center justify-center rounded-full border bg-muted text-xs font-medium tabular-nums"
			>
				{n}
			</span>
			<div
				className={cn(
					"flex min-w-0 flex-col gap-2 pb-6 transition-opacity last:pb-0",
					dimmed && "opacity-60",
				)}
			>
				<h3 className="pt-0.5 text-sm font-medium">{title}</h3>
				{children}
			</div>
		</li>
	);
}

// The connection steps: API key (slot), endpoint and ready-to-copy client
// setup. Steps 2 and 3 are dimmed while the owner has the MCP server turned
// off, since nothing can connect then.
export function McpConnection({ apiKey }: { apiKey: ReactNode }) {
	const status = useQuery(mcpStatusQueryOptions);
	const isOwner = useHasRole("owner");
	const enabled = status.data?.enabled ?? false;

	return (
		<>
			{!status.isLoading && !enabled && (
				<div className="flex items-start gap-2 rounded-lg border border-dashed p-3 text-sm text-muted-foreground">
					<CircleAlert className="mt-0.5 size-4 shrink-0" />
					<span>
						The MCP server is turned off for this instance, so agents cannot
						connect.{" "}
						{isOwner ? (
							<Link
								to="/instance-settings"
								hash="mcp"
								className="text-foreground underline underline-offset-2"
							>
								Turn it on in Instance Settings
							</Link>
						) : (
							"Ask the instance owner to turn it on."
						)}
					</span>
				</div>
			)}

			<ol className="flex flex-col">
				<Step n={1} title="API key">
					{apiKey}
				</Step>
				{status.isLoading ? (
					<li>
						<Skeleton className="h-32 w-full" />
					</li>
				) : (
					<>
						<Step n={2} title="MCP endpoint" dimmed={!enabled}>
							<Label htmlFor="mcp-endpoint" className="sr-only">
								MCP endpoint
							</Label>
							<div className="flex gap-2">
								<Input
									id="mcp-endpoint"
									readOnly
									disabled={!enabled}
									value={MCP_ENDPOINT}
									onFocus={(e) => e.target.select()}
									className="font-mono"
								/>
								<CopyButton
									text={MCP_ENDPOINT}
									label="Copy endpoint"
									disabled={!enabled}
								/>
							</div>
						</Step>
						<Step n={3} title="Add to Claude Code" dimmed={!enabled}>
							<div className="flex items-start gap-2">
								<pre
									id="mcp-claude-code"
									className="min-w-0 flex-1 whitespace-pre-wrap break-all rounded-md border bg-muted/40 px-3 py-2 font-mono text-xs leading-relaxed"
								>
									<code>{COMMAND}</code>
								</pre>
								<CopyButton
									text={COMMAND}
									label="Copy Claude Code command"
									disabled={!enabled}
								/>
							</div>
							<p className="text-xs text-muted-foreground">
								Replace <code className="font-mono">&lt;your-api-key&gt;</code>{" "}
								with your key. Other clients, such as Claude Desktop:{" "}
								<a
									href={MCP_DOCS_URL}
									target="_blank"
									rel="noreferrer"
									className="underline underline-offset-2"
								>
									docs/mcp.md
								</a>
								.
							</p>
						</Step>
					</>
				)}
			</ol>
		</>
	);
}
