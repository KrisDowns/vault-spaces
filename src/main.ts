import { Plugin } from "obsidian";
import { Dashboard, VIEW } from "./dashboard";

export default class VaultSpaces extends Plugin {
    onload() {
        this.registerView(VIEW, leaf => new Dashboard(leaf));
        this.addCommand({
            id: "open-dashboard",
            name: "Open folder dashboard",
            callback: async () => {
                const { workspace, vault } = this.app;
                const folder = workspace.getActiveFile()?.parent ?? vault.getRoot();
                await workspace.getLeaf("tab").setViewState({
                    type: VIEW, active: true, state: { path: folder.path }
                });
            }
        });
    }
}
