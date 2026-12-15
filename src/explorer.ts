import { TFolder, type Vault } from "obsidian";

// File Explorer markup is private. Only claim a validated folder label.
export function clickedFolder(event: MouseEvent, vault: Vault): TFolder | null {
    if (event.defaultPrevented || event.button !== 0 || event.shiftKey || event.altKey) return null;
    const target = event.target;
    if (!(target instanceof Element)) return null;
    if (target.closest(".collapse-icon, .nav-folder-collapse-indicator, button, a, input, textarea, [contenteditable=true]")) return null;
    const label = target.closest(".nav-folder-title-content");
    const row = label?.closest('.workspace-leaf-content[data-type="file-explorer"] .nav-folder-title[data-path]');
    const path = row?.getAttribute("data-path");
    if (!path || path === "/") return null;
    const file = vault.getAbstractFileByPath(path);
    return file instanceof TFolder ? file : null;
}
