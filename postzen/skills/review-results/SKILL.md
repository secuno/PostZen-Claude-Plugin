---
name: review-results
description: Review how social media posts performed, using PostZen analytics. Use when the user asks how posts did, which post did best, how followers changed, when to post, or wants a weekly or monthly social media report.
---

# Review results in PostZen

1. Settle the period (default: the last 30 days) and the channels (default: all).
2. Call `get_analytics` for the totals, the period before, and the top posts. Call `get_post_analytics` for numbers per post; sort by interactions, reach or views.
3. Lead with the answer: what went up or down, and the best post. Then show a short table.
4. Compare channels with care, because networks count differently. Compare a channel with its own earlier period first.
5. For "when should I post", call `get_analytics` with `view: best_times` and a `channel_id`. If it is not ready, there are too few posts to say. Change the posting times with `set_posting_times` only after the user approves the whole new week, because it replaces the old one.
6. End with one or two next steps taken from the numbers, such as reusing the best post with `duplicate_post`, which makes a draft.

## Rules

- `null` means the network gives no such number. Say "not available", never 0.
- Name the period and the channels in every answer.
- Say what the numbers show, and mark a guess about the reason as a guess.
- How far back the history goes depends on the workspace. If a request goes further, say what is available.
