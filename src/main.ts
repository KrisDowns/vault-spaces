import { Notice, Plugin, type TFolder } from "obsidian";
import { Dashboard, VIEW } from "./dashboard";
import { clickedFolder } from "./explorer";

export default class VaultSpaces extends Plugin {
    onload() {
        this.registerView(VIEW, leaf => new Dashboard(leaf));
        this.addCommand({
            id: "open-dashboard",
            name: "Open folder dashboard",
            callback: () => {
                const { workspace, vault } = this.app;
                return this.openFolder(workspace.getActiveFile()?.parent ?? vault.getRoot(), true);
            }
        });
        this.registerDomEvent(document, "click", event => {
            const folder = clickedFolder(event, this.app.vault);
            if (!folder) return;
            event.preventDefault();
            event.stopPropagation();
            void this.openFolder(folder, event.ctrlKey || event.metaKey);
        }, { capture: true });
    }

    private async openFolder(folder: TFolder, newTab: boolean) {
        try {
            const workspace = this.app.workspace;
            let leaf = workspace.getLeaf(newTab ? "tab" : false);
            if (!newTab && leaf.getViewState().pinned) leaf = workspace.getLeaf("tab");
            await leaf.setViewState({
                type: VIEW, active: true, state: { path: folder.path }
            });
        } catch (error) {
            console.error("Vault Spaces could not open dashboard", error);
            new Notice("Vault Spaces could not open the folder dashboard.");
        }
    }
}
