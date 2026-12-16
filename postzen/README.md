# PostZen.ai by Secuno

Plan, schedule and publish social media posts, answer comments and messages, and see what works, from your PostZen workspace.

## What you need

A PostZen account at [postzen.ai](https://postzen.ai) with at least one connected channel. When you connect, you sign in to PostZen, choose the workspace, and choose the access: Read, or Read & write.

## What you can ask

- "Which channels are connected, and what is scheduled this week?"
- "Draft a post about our new opening hours for all my channels and show me how it looks on each."
- "Show the open comments and suggest a reply to the newest one."
- "How did my posts do in the last 30 days, and which one did best?"

## What is inside

| Part | What it does |
|---|---|
| PostZen connector | Reaches your workspace at `https://app.postzen.ai/mcp` |
| `get-started` | Shows your workspace and channels and makes a first draft |
| `plan-posts` | Writes, previews, schedules and moves posts |
| `answer-inbox` | Reads comments and messages and prepares replies |
| `review-results` | Explains how posts performed |

The skills tell Claude to ask before it schedules, publishes, replies or deletes. What a channel can do depends on its network.

## Data

The plugin has no code that runs on your computer and stores nothing itself. Claude sends what a request needs (post texts, image links, replies) to your PostZen account at `app.postzen.ai`, and reads posts, media details, comments, messages and analytics from it. Posts and replies you approve go from PostZen to the social networks you connected. You can disconnect at any time in PostZen or in Claude.

[Privacy policy](https://postzen.ai/privacy/) · [Terms](https://postzen.ai/terms/) · [Documentation](https://docs.postzen.ai) · [Support](https://postzen.ai/contact/)
