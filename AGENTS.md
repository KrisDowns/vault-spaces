# Development instructions

Read ROADMAP.md and SECURITY.md before editing. Work only on the requested milestone. Prefer small TypeScript modules, documented Obsidian APIs, lifecycle-managed listeners and platform-neutral DOM helpers. Document any unavoidable internal API and fallback in ARCHITECTURE.md.

Keep vault access read-only unless the user explicitly initiates a write. Preserve Markdown and frontmatter. Avoid dependencies and network access. Run npm ci on fresh checkouts and npm test before delivery. Add regression tests and report real-host checks separately. Keep README, architecture, security, roadmap and changelog current. Align package and manifest versions. Exclude generated main.js from Git and include it in install archives.
