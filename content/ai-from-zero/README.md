# AI from zero: course source

Each lesson page under `/ai-from-zero/` is generated from a file here. Edit these files, never the generated HTML.

- `part-N.md`: the LinkedIn post text, as posted, under a short header (`title`, `topic`, `posted`, optional `image`, `alt`, `code`, and one `source: Name | checked YYYY-MM-DD` line per source).
- `code/`: full code for a lesson's try-this exercise, linked from a part's `code:` line.
- `course.json`: the five modules, and titles for parts not posted yet (shown as "Coming soon").
- Images live in `/ai-from-zero/images/part-N.png`.

The build drops the hashtags and the "Coming up" line, uses the paragraph after the hook as the lead, and shows the "Try this" paragraph in its own box.

## Add a part

1. Add `part-N.md` (and its image), then remove that part from `upcoming` in `course.json`.
2. Run `node scripts/build-course.mjs` from the repo root.
3. Commit the source and the generated pages together. The site itself needs no build step.
