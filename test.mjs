import { test } from "node:test";
import assert from "node:assert/strict";

import { registerHooks } from "node:module";
const hooks = registerHooks({
    resolve(name, context, next) {
        if (name === "obsidian") return { shortCircuit: true, url: new URL("./mock.cjs", import.meta.url).href };
        return next(name, context);
    }
});
import host from "./mock.cjs";
const { TFolder, TFile } = host;
const VaultSpaces = (await import("./main.js")).default.default;
hooks.deregister();

globalThis.document = new EventTarget();
async function setup(active = false, saved) {
    const root = new TFolder("Vault");
    const folder = new TFolder("Books", root);
    const note = new TFile("Read.MD", folder);
    new TFile("cover.png", root);
    const events = {};
    const plugin = new VaultSpaces();
    plugin.saved = saved;
    const leaf = {
        setViewState: ({state}) => view.setState(state, {}),
        openFile: file => { leaf.opened = file; }
    };
    plugin.app = leaf.app = {
        vault: {
            getRoot: () => root,
            getName: () => "Test",
            getAbstractFileByPath: path => path === "/" ? root : root.children.find(c => c.path === path),
            on: (event, handler) => { events[event] = handler; }
        },
        workspace: { getLeavesOfType: () => [{ view }], getLeaf: () => leaf, getActiveFile: () => active ? note : null }
    };
    await plugin.onload();
    const view = plugin.factory(leaf);
    await view.onOpen();
    await plugin.open();
    return { plugin, root, folder, note, events, view, leaf, el: view.contentEl };
}

test("root excludes attachments and descendants, navigation opens exact note", async () => {
    const { el, leaf, note } = await setup();
    assert.deepEqual(Object.keys(el.buttons), ["Cards", "List", "Books"]);
    await el.buttons.Books.onclick();
    await el.buttons["Read.MD"].onclick();
    assert.equal(leaf.opened, note);
    await el.buttons.Vault.onclick();
    assert.deepEqual(Object.keys(el.buttons), ["Cards", "List", "Books"]);
});

test("active note starts in parent and vault events refresh the view", async () => {
    const { view, folder, el, root, events } = await setup(true);
    assert.equal(view.getState().path, "Books");
    new TFile("New.md", folder);
    events.create();
    assert.ok(el.buttons["New.md"]);
    folder.path = folder.name = "Reading";
    events.rename();
    assert.equal(view.getState().path, "Reading");
    root.children.shift();
    events.delete();
    assert.equal(view.getState().path, "/");
});

test("stale workspace state falls back to root", async () => {
    const { view } = await setup();
    await view.setState({path:"gone"}, {});
    assert.equal(view.getState().path, "/");
});

test("layout persists across refresh and reload, with cards as fallback", async () => {
    const { plugin, el, events } = await setup(false, { layout: "invalid" });
    assert.equal(el.dataset.vsLayout, "cards");
    await el.buttons.List.onclick();
    events.create();
    assert.equal(el.dataset.vsLayout, "list");
    const next = await setup(false, plugin.saved);
    assert.equal(next.el.dataset.vsLayout, "list");
    await next.el.buttons.Cards.onclick();
    assert.deepEqual(next.plugin.saved, { layout: "cards" });
});
