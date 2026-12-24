import { exports } from "cloudflare:workers";

const PROTOCOL_VERSION = "2026-07-28";

export interface ToolReply {
	id: number;
	result: {
		content: { type: string; text: string }[];
		structuredContent?: Record<string, unknown>;
		isError?: boolean;
	};
}

/**
 * Sends one tools/call request through the Worker's own fetch, as a real client would.
 * There is no handshake or session: the headers and _meta describe each request in full.
 */
export async function callTool(
	id: number,
	name: string,
	args: Record<string, unknown>,
): Promise<ToolReply> {
	const response = await exports.default.fetch("http://localhost/mcp", {
		method: "POST",
		headers: {
			// Real HTTP adds Host by itself. This in-process fetch doesn't, and the handler checks it.
			Host: "localhost",
			"Content-Type": "application/json",
			Accept: "application/json, text/event-stream",
			"MCP-Protocol-Version": PROTOCOL_VERSION,
			"Mcp-Method": "tools/call",
			"Mcp-Name": name,
		},
		body: JSON.stringify({
			jsonrpc: "2.0",
			id,
			method: "tools/call",
			params: {
				name,
				arguments: args,
				_meta: {
					"io.modelcontextprotocol/protocolVersion": PROTOCOL_VERSION,
					"io.modelcontextprotocol/clientInfo": { name: "step-01-tests", version: "1.0.0" },
					"io.modelcontextprotocol/clientCapabilities": {},
				},
			},
		}),
	});

	const body = await response.text();
	if (!response.ok) throw new Error(`HTTP ${response.status}: ${body}`);

	// Streamable HTTP may answer with plain JSON or with an event stream.
	if (!response.headers.get("content-type")?.includes("text/event-stream")) {
		return JSON.parse(body) as ToolReply;
	}
	const data = body.split("\n").find((line) => line.startsWith("data: {"));
	if (data === undefined) throw new Error(`No reply in the event stream: ${body}`);
	return JSON.parse(data.slice("data: ".length)) as ToolReply;
}
