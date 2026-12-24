import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
	// config: true reads cloudflare.config.ts, so tests run in the real Workers runtime.
	plugins: [cloudflareTest({ config: true })],
	// The first request loads the whole Worker, which can take longer than the default 5 seconds.
	test: { testTimeout: 30_000 },
});
