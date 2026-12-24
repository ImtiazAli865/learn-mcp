import { expect, it } from "vitest";
import { callTool } from "./call-tool.ts";

it("gives each of 20 concurrent greet calls its own name", async () => {
	// Two-digit numbers, so that no name is contained in another (Learner-1 is in Learner-10).
	const names = Array.from({ length: 20 }, (_, i) => `Learner-${String(i + 1).padStart(2, "0")}`);

	const replies = await Promise.all(names.map((name, i) => callTool(i + 1, "greet", { name })));

	expect(replies).toHaveLength(20);
	replies.forEach((reply, i) => {
		expect(reply.id).toBe(i + 1);

		const wholeReply = JSON.stringify(reply);
		const namesFound = names.filter((name) => wholeReply.includes(name));
		expect(namesFound).toEqual([names[i]]);
	});
});
