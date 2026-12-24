import { expect, it } from "vitest";
import { callTool } from "./call-tool.ts";

it("returns UTC and says so when no timezone is given", async () => {
	const { result } = await callTool(1, "get_time", {});

	expect(result.isError).not.toBe(true);
	expect(result.structuredContent?.timezone).toBe("UTC");
	expect(result.content[0]?.text).toContain("No timezone was given, so this is UTC");
});

it("uses the timezone it is given", async () => {
	const { result } = await callTool(1, "get_time", { timezone: "Asia/Karachi" });

	expect(result.isError).not.toBe(true);
	expect(result.structuredContent?.timezone).toBe("Asia/Karachi");
});

it("returns a helpful error for a timezone that does not exist", async () => {
	const { result } = await callTool(1, "get_time", { timezone: "Mars/Olympus" });

	expect(result.isError).toBe(true);
	expect(result.content[0]?.text).toContain("Mars/Olympus");
	expect(result.content[0]?.text).toContain("Asia/Karachi");
});
