# CLAUDE.md

The Claude plugin of PostZen. Read `README.md` for the layout, checks and release steps. The ChatGPT plugin is a separate repository with its own skills and version (`../chatgpt`).

- **This repository becomes public.** No reviewer logins, keys, customer data or internal notes, not even in commit messages.
- **Names and limits come from the server.** A skill may only name tools in `scripts/tools.txt`. The server is the app repository (`../../AdminPanel/internal/mcpserver`).
- **Ask before acting:** every skill keeps the rule that the user confirms before anything is scheduled, published, sent or deleted.
- **No plans, prices, trials or upgrades** in any text, and no claim that a network is supported: `list_channels` is the truth.
- Raise the version with every release. Run `node scripts/check.mjs` and `claude plugin validate ./postzen` before every commit.
- The submission plan and state are in the app repository: `../../AdminPanel/docs/56-ai-directories.md`.
