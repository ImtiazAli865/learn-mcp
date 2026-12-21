# Step 00: Readiness check, my notes

## Tool versions (21 Dec 2026)

| Tool | Version |
| --- | --- |
| Node.js | v26.15.1 |
| npm | 11.21.3 |
| git | 2.54.0.windows.1 |
| npx cf | 1.2.0 |

Skill self-tests: work-checker 38 of 38 passed, practice-questions 29 of 29 passed.

## The seven checks

| Check | Passed? | What I read |
| --- | --- | --- |
| 1. Git and GitHub | Yes: I forked the repo and cloned it with GitHub Desktop. I will commit, tag and push after this file is saved. | README text |
| 2. The terminal | Yes, first try | PowerShell output (versions and the $env:STOCKROOM_ENV test) |
| 3. Reading TypeScript | Yes, on the second try. My first answer missed the return value of the function. | Function signatures (13.6), data schemas (14.4), validation rules (14.5), async and await (14.8), plus an explanation in a separate chat. |
| 4. HTTP, JSON and APIs | Yes, first try | curl.exe output |
| 5. SQL basics | Yes, on the second try. I first got the WHERE condition backwards. | Database structure, primary and foreign keys (19.2), JOIN, GROUP BY and SUM (19.3), plus an explanation in a separate chat. |
| 6. Keeping secrets safe | Yes, after I found the right .gitignore lines. | API key security and environment variables (14.7, F0), what .dev.vars is (F1), plus an explanation in a separate chat. |
| 7. Working with Claude in a Claude project | Yes, first try | Project settings |

## Reflection

- What I learned: I learned that environment variables exist only within a session window, so we store secrets in the .dev.vars file.
- What was hard and how I got past it: I initially misunderstood the meaning of WHERE in SQL, but after reading the lesson, I understood it correctly.
- What I will learn next on my own: I still need to study the remaining TypeScript sections, such as 13.3 and 14.9.
