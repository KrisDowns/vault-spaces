import { ItemView, TFile, TFolder, type ViewStateResult } from "obsidian";

export const VIEW = "vault-spaces-dashboard";

export class Dashboard extends ItemView {
    private folder?: TFolder;

    getViewType() { return VIEW; }
    getDisplayText() { return "Folder dashboard"; }
    getState() { return { path: this.folder?.path ?? "/" }; }

    async setState(state: Record<string, unknown>, result: ViewStateResult) {
        await super.setState(state, result);
        const target = typeof state.path === "string"
            ? this.app.vault.getAbstractFileByPath(state.path) : null;
        this.folder = target instanceof TFolder ? target : this.app.vault.getRoot();
        this.render();
    }

    async onOpen() {
        const vault = this.app.vault;
        const refresh = () => this.render();
        this.registerEvent(vault.on("create", refresh));
        this.registerEvent(vault.on("delete", refresh));
        this.registerEvent(vault.on("rename", refresh));
        this.render();
    }

    private navigate(folder: TFolder) {
        return this.leaf.setViewState({ type: VIEW, state: { path: folder.path } });
    }

    private render() {
        const { vault, workspace } = this.app;
        const root = vault.getRoot();
        if (!this.folder || vault.getAbstractFileByPath(this.folder.path) !== this.folder) {
            this.folder = root;
        }
        const folder = this.folder;
        const el = this.contentEl;
        el.empty();
        const nav = el.createEl("nav", { attr: { "aria-label": "Folder path" } });
        const ancestors: TFolder[] = [];
        for (let parent = folder.parent; parent; parent = parent.parent) {
            ancestors.unshift(parent);
        }
        for (const parent of ancestors) {
            nav.createEl("button", { text: parent === root ? "Vault" : parent.name })
                .onclick = () => this.navigate(parent);
            nav.createSpan({ text: " / " });
        }
        el.createEl("h2", { text: folder === root ? "Vault" : folder.name });
        const folders = folder.children.filter((child): child is TFolder => child instanceof TFolder);
        const notes = folder.children.filter((child): child is TFile =>
            child instanceof TFile && child.extension.toLowerCase() === "md");
        if (!folders.length && !notes.length) el.createEl("p", { text: "No folders or Markdown notes." });
        for (const [title, entries] of [["Folders", folders], ["Notes", notes]] as const) {
            if (!entries.length) continue;
            el.createEl("h3", { text: title });
            const list = el.createEl("ul");
            for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
                const button = list.createEl("li").createEl("button", { text: entry.name });
                button.onclick = () => entry instanceof TFolder
                    ? this.navigate(entry) : workspace.getLeaf("tab").openFile(entry);
            }
        }
    }
}
