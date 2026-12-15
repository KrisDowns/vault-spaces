import { Notice, Plugin, type TFolder } from "obsidian";
import { Dashboard, VIEW, type Layout } from "./dashboard";
import { clickedFolder } from "./explorer";

export default class VaultSpaces extends Plugin {
    layout: Layout = "cards";

    async onload() {
        if ((await this.loadData())?.layout === "list") this.layout = "list";
        this.registerView(VIEW, leaf => new Dashboard(leaf, this));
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

    async chooseLayout(layout: Layout) {
        this.layout = layout;
        for (const leaf of this.app.workspace.getLeavesOfType(VIEW)) {
            if (leaf.view instanceof Dashboard) leaf.view.applyLayout();
        }
        try {
            await this.saveData({ layout });
        } catch {
            new Notice("Vault Spaces could not save the layout preference.");
        }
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
