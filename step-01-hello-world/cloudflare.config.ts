import { defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "learn-mcp-step-01",
		// Today's date in UTC when this step was created. A date ahead of UTC is rejected.
		compatibilityDate: "2026-12-22",
		entrypoint,
		// Off on purpose: this step doesn't need logs, traces or Issues, and usage may cost money.
		observability: {
			enabled: false,
			logs: { enabled: false },
			traces: { enabled: false },
			issues: { enabled: false },
		},
	},
});
