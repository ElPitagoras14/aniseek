export interface LandingChapter {
	tag: string;
	title: string;
	body: string;
}

export const REPO_QUICK_START_URL =
	"https://github.com/ElPitagoras14/aniseek#quick-start";

// Public copy describes shipped capability only: one scraping provider today,
// no built-in player and no watch progress.
export const LANDING_HIGHLIGHTS = [
	"No torrents, no indexers",
	"Files stay on your disk",
	"Live download progress",
	"MCP server for AI agents",
];

export const LANDING_CHAPTERS: LandingChapter[] = [
	{
		tag: "Search · Saved list",
		title: "Find the show, save the ones you follow",
		body: "Search by title, then open any result for its cover art, synopsis, genres and full episode list. Bookmark what you want to follow: your saved list is what feeds the airing calendar.",
	},
	{
		tag: "Episode downloads",
		title: "Queue an episode, a range or a whole season",
		body: "Follow progress live, retry the ones that fail, and save finished files from your browser. The files are written to your server's disk.",
	},
	{
		tag: "Airing calendar · Storage",
		title: "Know what's airing, know what it costs",
		body: "See which of your saved shows are still airing, grouped by the weekday their new episodes come out. Check how much disk space each series takes and delete a series or single episodes when you need the room.",
	},
	{
		tag: "AI agents (MCP)",
		title: "Or hand it to an agent",
		body: "Turn on the built-in MCP server and let an agent like Claude search, save and download for you, with your own API key and permissions.",
	},
];

export const LANDING_COMPOSE_STEPS = [
	"Grab compose.yaml",
	"Set your owner account in .env",
	"docker compose up -d",
];
