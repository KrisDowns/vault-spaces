import { setIcon, type WorkspaceLeaf, ItemView, TFile, TFolder, type ViewStateResult } from "obsidian";
import type VaultSpaces from "./main";
export type Layout = "cards" | "list";

export const VIEW = "vault-spaces-dashboard";

export class Dashboard extends ItemView {
    private folder?: TFolder;
    private controls = new Map<Layout, HTMLButtonElement>();

    constructor(leaf: WorkspaceLeaf, private plugin: VaultSpaces) { super(leaf); }

    applyLayout() {
        this.contentEl.dataset.vsLayout = this.plugin.layout;
        for (const [layout, button] of this.controls) {
            button.setAttribute("aria-pressed", String(layout === this.plugin.layout));
        }
    }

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
        el.classList.add("vs-dashboard");
        const page = el.createDiv("vs-page");
        const nav = page.createEl("nav", { attr: { "aria-label": "Folder path" } });
        const ancestors: TFolder[] = [];
        for (let parent = folder.parent; parent; parent = parent.parent) ancestors.unshift(parent);
        for (const parent of ancestors) {
            nav.createEl("button", { text: parent === root ? "Vault" : parent.name })
                .onclick = () => this.navigate(parent);
            setIcon(nav.createSpan(), "chevron-right");
        }
        nav.createSpan({ text: folder === root ? "Vault" : folder.name, attr: { "aria-current": "page" } });
        const header = page.createDiv("vs-heading");
        header.createEl("h2", { text: folder === root ? vault.getName() : folder.name });
        const group = header.createDiv("vs-switch");
        for (const layout of ["cards", "list"] as const) {
            const title = layout === "cards" ? "Cards" : "List";
            const button = group.createEl("button", { attr: { "aria-label": title, title } });
            setIcon(button, layout === "cards" ? "layout-grid" : "list");
            button.onclick = () => this.plugin.chooseLayout(layout);
            this.controls.set(layout, button);
        }
        this.applyLayout();

        const folders = folder.children.filter((child): child is TFolder => child instanceof TFolder);
        const notes = folder.children.filter((child): child is TFile =>
            child instanceof TFile && child.extension.toLowerCase() === "md");
        if (!folders.length && !notes.length) {
            const empty = page.createDiv("vs-empty");
            setIcon(empty.createSpan(), "folder-open");
            empty.createEl("p", { text: "No folders or Markdown notes here." });
        }
        for (const [title, entries] of [["Folders", folders], ["Notes", notes]] as const) {
            if (!entries.length) continue;
            const heading = page.createEl("h3", { text: title });
            heading.createSpan({ text: String(entries.length) });
            const list = page.createDiv("vs-items");
            for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
                const button = list.createEl("button", { attr: { title: entry.name } });
                const isFolder = entry instanceof TFolder;
                setIcon(button.createSpan({ cls: isFolder ? "vs-folder" : "vs-note" }),
                    isFolder ? "folder" : "file-text");
                button.createSpan({ text: isFolder ? entry.name : entry.basename });
                button.onclick = () => entry instanceof TFolder
                    ? this.navigate(entry) : workspace.getLeaf("tab").openFile(entry);
            }
        }
    }
}
