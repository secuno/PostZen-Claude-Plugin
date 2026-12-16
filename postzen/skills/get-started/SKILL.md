---
name: get-started
description: Set up PostZen and make a first draft. Use when the user has just added PostZen, asks what it can do, asks which channels are connected, or a PostZen tool says the account is not connected.
---

# Get started with PostZen

Goal: the user sees their workspace and channels, and has one draft. Nothing is published in this workflow.

1. Call `get_workspace`. If the PostZen tools are missing or refuse the sign-in, ask the user to connect PostZen in this app's settings, then stop. They pick the workspace and the access there: Read, or Read & write.
2. Call `list_channels`. Show each channel by name and network. Point out the ones whose status is not connected: they are fixed in the PostZen app, not here.
3. If there is no channel, say that channels are connected at https://app.postzen.ai and stop.
4. Offer three things to do next, using the user's own channels: draft a post, see what is scheduled, or read the open comments.
5. If they want a draft, ask what it is about, then follow the plan-posts skill and save it as a draft.

## Rules

- `list_channels` is the truth for this workspace. Don't say a network is unsupported without looking there.
- Show times in the user's own time zone (`user_time_zone` from `get_workspace`).
- With Read access only, reading works and changes are refused. Say so, and that reconnecting with Read & write allows changes.
