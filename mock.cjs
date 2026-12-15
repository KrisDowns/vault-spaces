class TFolder {
    children = [];
    constructor(name, parent) {
        Object.assign(this, { name, parent, path: parent ? name : "/" });
        parent?.children.push(this);
    }
}
class TFile {
    constructor(name, parent) {
        Object.assign(this, { name, parent, extension: name.split(".").pop() });
        parent.children.push(this);
    }
}
class MockElement {
    buttons = {};
    empty() { this.buttons = {}; }
    createSpan() {}
    createEl(tag, options) {
        if (tag === "button") return this.buttons[options.text] = {};
        return this;
    }
}
class ItemView {
    contentEl = new MockElement();
    constructor(leaf) { this.leaf = leaf; this.app = leaf.app; }
    registerEvent() {}
    async setState() {}
}
class Plugin {
    registerDomEvent(target, type, fn, options) { target.addEventListener(type, fn, options); }
    registerView(type, factory) { this.factory = factory; }
    addCommand(command) { this.open = command.callback; }
}
module.exports = { Plugin, TFile, TFolder, ItemView };
