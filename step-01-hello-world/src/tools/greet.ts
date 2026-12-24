import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

// The model reads these descriptions to decide when to call the tool and what to send.
const inputSchema = z.object({
	name: z
		.string()
		.trim()
		.min(1)
		.max(100)
		.describe("The name of the person to greet, for example Ayesha"),
});

const outputSchema = z.object({
	greeting: z.string().describe("The finished greeting"),
});

export function registerGreet(server: McpServer): void {
	server.registerTool(
		"greet",
		{
			title: "Greet someone",
			description:
				"Returns a friendly greeting for one person. Use it when the user asks to greet, welcome or say hello to someone by name.",
			inputSchema,
			outputSchema,
			annotations: {
				readOnlyHint: true,
				destructiveHint: false,
				idempotentHint: true,
				openWorldHint: false,
			},
		},
		async ({ name }) => {
			const greeting = `Hello, ${name}! Welcome to Stockroom.`;

			// Text for the chat, structured content for programs that read the result.
			return {
				content: [{ type: "text", text: greeting }],
				structuredContent: { greeting },
			};
		},
	);
}
