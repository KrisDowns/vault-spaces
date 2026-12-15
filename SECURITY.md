# Security and privacy

The plugin reads local folder metadata and opens selected notes through Obsidian. It never writes notes or frontmatter. Obsidian can persist folder paths in workspace state. Names are rendered as text. Opening a note uses the host’s normal rendering and other enabled plugins.

No telemetry, network calls, services, credentials, remote code, eval or dynamic compilation. Keep these constraints in future features. Dependency installation contacts npm during development. Review lockfile changes and test builds in a disposable vault before installing in a personal vault. Report issues privately to the maintainer with synthetic filenames and no real vault data.

Selecting a layout saves only cards or list in the plugin’s data.json. No paths or note content are saved there.
