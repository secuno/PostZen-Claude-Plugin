---
name: plan-posts
description: Write, preview, schedule and reorganise social media posts in PostZen. Use when the user wants to draft a post, adapt one text to several channels, plan a week of content, add posts to the queue, move a scheduled post, or find out why a post failed.
---

# Plan posts in PostZen

## Write one post

1. Call `get_workspace` for the time zones and the current time, and `list_channels` for the channel ids. If the user didn't name channels, ask which ones.
2. Call `get_channel` for each chosen channel: its text limits, what it can take, and required options such as a board or a title.
3. Write the text. Give a network its own version in `platform_texts` when the limits or the tone differ.
4. Images or video: use `list_media` for what is in the library, `upload_media` for a public link, or `create_upload_link` for a file on the user's device. Add alt text to every image. Wait until a video is ready (`get_media`).
5. Call `preview_post`. Show the text each channel will publish and every failed check. An error blocks scheduling; a warning only informs.
6. Save it with `create_post` and `when: draft`, unless the user asked for a time.

## Schedule

1. Say exactly what will go out: channels, text, and the time in the user's time zone. Wait for a clear yes.
2. New post: `create_post` with `when` set to `at` (with `scheduled_at`), `queue` (next free posting slot) or `now`.
3. Existing draft or scheduled post: find it with `list_posts`, then `reschedule_post`.
4. Confirm the result with the time the tool returned.

## Plan a week

1. Call `list_posts` with `from` and `to` to see what is already planned, `find_free_slots` for the posting times, and `get_limits` before a batch.
2. Propose a table: day, time, channels, idea. Change it until the user agrees.
3. Save the posts as drafts first. Schedule them only after the user approves the plan.
4. Reuse `list_templates` and `list_hashtag_groups` when they fit.

## A failed post

Call `get_post` and read the error on each channel. Explain it, fix the cause, then use `retry_post` after the user agrees. A channel that needs reconnecting is fixed in the PostZen app.

## Rules

- Publishing can't be undone here: `delete_post` removes the post from PostZen, and a published post stays live on the network. Always ask before you schedule, publish or delete.
- When unsure, save a draft. Drafts never publish.
- Don't invent facts, prices, dates or quotes for a post. Ask.
- If a limit refuses something, say which limit and when it resets, and work within it.
