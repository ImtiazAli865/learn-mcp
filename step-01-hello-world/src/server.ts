import { McpServer } from "@modelcontextprotocol/server";
import { registerGetTime } from "./tools/get-time.ts";
import { registerGreet } from "./tools/greet.ts";

/**
 * Builds a new MCP server. The handler calls this for every request, because one
 * Worker answers many users at once and a shared server could mix up their replies.
 */
export function createServer(): McpServer {
	const server = new McpServer({ name: "learn-mcp-step-01", version: "1.0.0" });

	registerGreet(server);
	registerGetTime(server);

	return server;
}
