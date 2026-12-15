# Vault Spaces

A lightweight, local-first Obsidian navigation and personalization plugin.

A local folder browser for Obsidian. Version 0.3.0 is a personal test build.

## Install and use

Use the compiled archive, since GitHub’s source ZIP omits main.js. Extract vault-spaces-0.3.0.zip into your test vault’s .obsidian/plugins/ directory. Check that main.js, manifest.json and styles.css sit together. Restart Obsidian and enable Vault Spaces under Settings → Community plugins.

Run **Vault Spaces: Open folder dashboard** from the command palette. A new tab starts at the active file’s parent or the vault root. Use the ancestor buttons to go up, folders to drill down and note buttons to open a separate tab. Click a folder name in the main File Explorer to reuse the active tab. Ctrl or Cmd opens a new tab. Pinned tabs are protected. Use the arrow to expand or collapse. Folder notes appear as ordinary notes.

Use the grid and list buttons beside the title to switch all dashboards. Cards are the default. The plugin remembers your choice in its own data.json. Keep that file when updating. Note labels omit the Markdown extension.

## Development

Use Node 24 and npm. Run `npm ci` then `npm test` to type-check, bundle and test against a mock host. For a build alone run `npm run build`. Copy main.js, manifest.json and styles.css into the plugin directory and reload the plugin after changes.

## Manual acceptance checks

- Test desktop and mobile with no file open and with a nested note active. Verify tab behavior, long labels, touch, keyboard focus and light/dark contrast.
- Check empty folders, duplicate note names in different folders and attachments. Navigate up two levels.
- Create, move, rename and delete children and ancestors. Verify the displayed folder follows moves or returns to root on deletion.
- Restart with a dashboard open. Check restored paths. Disable and re-enable the plugin and check for duplicate commands or console errors.
- Check responsiveness during bulk imports. The declared 1.6.0 minimum is provisional.
- Click folder names, arrows and notes separately. Check Ctrl/Cmd, pinned tabs, rename, drag and context menus. Disable the plugin and verify normal clicks return.

After building, open explorer-test.html in Chromium and check for “Passed” below the sample tree. This tests synthetic markup only.
