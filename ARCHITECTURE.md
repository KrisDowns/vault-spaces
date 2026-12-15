# Architecture

Based on [Obsidian Sample Plugin](https://github.com/obsidianmd/obsidian-sample-plugin/tree/9bb372bc7f23d8b0e3cf0e2f3bb4c6ef26e63b34). Retain the TypeScript Plugin entry point and esbuild CommonJS bundle. Obsidian supplies the only runtime import. Omit sample settings and demo commands.

src/main.ts owns command and view registration. src/dashboard.ts owns one ItemView per leaf. The leaf stores a folder path in workspace state. A live TFolder reference tracks renames. Missing paths resolve to root. Navigation sets leaf state so tabs remain independent.

Render only direct children, grouped by type and alphabetized on copies. View-scoped vault events cover creation, deletion and rename including moves. Every event redraws each open dashboard, even for unrelated changes. This can reset focus and cost time during bulk operations. Measure before adding event filtering or batching.

## File Explorer integration

The public API lacks a cancellable folder label hook. src/explorer.ts isolates the undocumented File Explorer leaf type, title and content CSS classes and data-path attribute. A lifecycle-managed capture listener on the main document handles primary clicks on recognized labels only after resolving a TFolder. Other windows, unrecognized markup and stale paths retain native behavior. The command remains independent. Verify selectors and event order after host upgrades. No private methods are patched.

## Layout

One DOM tree supports both layouts. Scoped styles.css uses theme variables and an auto-fill grid. Changing layout updates the data attribute and pressed states across loaded views without rebuilding buttons. Plugin loadData/saveData persists the choice. Icons come from Obsidian setIcon.
