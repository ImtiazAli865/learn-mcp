import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

const inputSchema = z.object({
	timezone: z
		.string()
		.trim()
		.min(1)
		.max(64)
		.optional()
		.describe("IANA timezone name, for example Asia/Karachi. Leave it out to get UTC."),
});

const outputSchema = z.object({
	timezone: z.string().describe("The timezone used for localTime"),
	localTime: z.string().describe("The current date and time in that timezone"),
	utc: z.string().describe("The same moment in UTC, in ISO 8601 format"),
});

/** Formats a moment in a timezone. Throws a RangeError if the timezone doesn't exist. */
function formatInTimezone(moment: Date, timezone: string): string {
	return new Intl.DateTimeFormat("en-GB", {
		timeZone: timezone,
		dateStyle: "full",
		timeStyle: "long",
	}).format(moment);
}

export function registerGetTime(server: McpServer): void {
	server.registerTool(
		"get_time",
		{
			title: "Get the current time",
			description:
				"Returns the current date and time in one timezone. Use it when the user asks what time or date it is, now, in a place. Convert the place to an IANA timezone first, for example Lahore to Asia/Karachi. Without a timezone it returns UTC.",
			inputSchema,
			outputSchema,
			annotations: {
				readOnlyHint: true,
				destructiveHint: false,
				idempotentHint: true,
				openWorldHint: false,
			},
		},
		async ({ timezone }) => {
			const now = new Date();
			const zone = timezone ?? "UTC";

			let localTime: string;
			try {
				localTime = formatInTimezone(now, zone);
			} catch {
				// Return the problem instead of throwing, so the model can correct it and retry.
				return {
					isError: true,
					content: [
						{
							type: "text",
							text: `"${zone}" is not a timezone I know. Use an IANA name such as Asia/Karachi or Europe/London, or leave timezone out to get UTC.`,
						},
					],
				};
			}

			// Say when UTC was our choice, so nobody mistakes it for the user's local time.
			const text =
				timezone === undefined
					? `No timezone was given, so this is UTC: ${localTime}.`
					: `The time in ${zone} is ${localTime}.`;

			return {
				content: [{ type: "text", text }],
				structuredContent: { timezone: zone, localTime, utc: now.toISOString() },
			};
		},
	);
}
