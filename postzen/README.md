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

## What the connector's tools can do

With Read access, only the reading tools work. With Read & write, the tools can also act in your workspace:

- **Publish:** create, schedule and reschedule posts, publish them right away, add them to your queue, and retry failed ones. These posts go out on your connected social channels, where people can see them.
- **Send:** reply to comments and direct messages, and like comments, as your channel. A reply goes out at once, with no draft step.
- **Delete:** delete posts and templates in PostZen for good. A post that is already published stays live on the network.
- **Change:** edit posts, templates and alt text, move posts back to drafts, and replace a channel's weekly posting times.
- **Add:** upload images and video, create one-time upload links that work without signing in, copy posts, and save templates.
- **Team inbox:** mark conversations as read or done, assign them to a teammate (who gets an alert), and add internal notes.

The tools can't make payments, change your plan, members, roles or access, connect or disconnect channels, or hide or delete comments.

## Data

The plugin has no code that runs on your computer and stores nothing itself. Claude sends what a request needs (post texts, image links, replies) to your PostZen account at `app.postzen.ai`, and reads posts, media details, comments, messages and analytics from it. Posts and replies you approve go from PostZen to the social networks you connected. You can disconnect at any time in PostZen or in Claude.

[Privacy policy](https://postzen.ai/privacy/) · [Terms](https://postzen.ai/terms/) · [Documentation](https://docs.postzen.ai) · [Support](https://postzen.ai/contact/)
