# Step 01 notes: Hello World: A Minimal Remote MCP Server on Cloudflare

Live server: https://learn-mcp-step-01.imtiazali865.workers.dev/mcp
Route: FDE Hackathon
Hours: in class 0 · at home 6 · total 6
## What I built and how to run it

A small remote MCP server on Cloudflare Workers with two tools: `greet` returns a friendly greeting, and `get_time` returns the current time in one timezone. Clients such as Claude and ChatGPT reach it at `/mcp` over Streamable HTTP. It has no sign-in and stores no data.

Run every command from `step-01-hello-world/`.

Install the packages (once):

```powershell
npm install
```

Run it on this PC, then use `http://127.0.0.1:8788/mcp`:

```powershell
npx cf dev --port 8788 --host 127.0.0.1
```

Test it (type-check, then the 4 tests):

```powershell
npm run typecheck
npm test
```

Call a tool with the MCP Inspector (swap in the live URL to test the deployed server):

```powershell
npx @modelcontextprotocol/inspector@2.20.0 --cli http://127.0.0.1:8788/mcp --transport http --protocol-era modern --method tools/call --tool-name greet --tool-arg name=Ayesha
```

Deploy it (sign in first, in the browser):

```powershell
npx cf auth login
npx cf deploy
```

## My decisions

- `get_time` returns UTC when no timezone is given, and says so in the reply.
- An unknown timezone returns a clear error with an example, so the model can correct it and try again.
- The handler is created once, "The handler is created once, and every request gets a new `McpServer`, so replies don't get mixed up. A test sends 20 `greet` calls together to check this.
- Plain Vite, Vitest and `tsc`, without the scaffold's extra Vite+ and lint setup.
- No sign-in yet, because the tools hold no data.
- Cloudflare logs, Issues and traces are off, because this step doesn't need them and I'm on the free plan.

## Known issue

When Claude started the local server (`cf dev`) on December 23, 2026, MCP replies were cut off with a `terminated` error, on both Node 26 and Node 24. It did not happen when I started the server from my own PowerShell, and replies from the live server arrived complete. The cause is unknown.

## Practice

Practice: 1 B, 2 D, 3 A, 4 C, 5 A, 6 C, 7 B, 8 D, 9 A, 10 C, 11 D, 12 C, 13 A, 14 D, 15 D

## Reflection

- What I learned:I deployed first MCP server to Cloudflare and used it in both Claude and ChatGPT.I learned that working on my PC and working live are different, so I must test the deployed URL too.
- What was hard, and how I got past it:The local server cut off its replies. I ruled out the Node version, the tools and the reply size, then deployed and saw the live server works. The cause is still unknown.
- What I will learn next on my own:Before the next steps, I want to learn how to keep each user's data separate and how sign-in works
