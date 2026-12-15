# Architecture

Based on [Obsidian Sample Plugin](https://github.com/obsidianmd/obsidian-sample-plugin/tree/9bb372bc7f23d8b0e3cf0e2f3bb4c6ef26e63b34). Retain the TypeScript Plugin entry point and esbuild CommonJS bundle. Obsidian supplies the only runtime import. Omit sample settings and demo commands.

src/main.ts owns command and view registration. src/dashboard.ts owns one ItemView per leaf. The leaf stores a folder path in workspace state. A live TFolder reference tracks renames. Missing paths resolve to root. Navigation sets leaf state so tabs remain independent.

Render only direct children, grouped by type and alphabetized on copies. View-scoped vault events cover creation, deletion and rename including moves. Every event redraws each open dashboard, even for unrelated changes. This can reset focus and cost time during bulk operations. Measure before adding event filtering or batching.

Keep future explorer integration separate from the view. Investigate public hooks first and preserve disclosure behavior. Decide folder-note naming and safe rendering before adding inline content. No undocumented API is used.
