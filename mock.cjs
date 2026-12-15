class TFolder {
    children = [];
    constructor(name, parent) {
        Object.assign(this, { name, parent, path: parent ? name : "/" });
        parent?.children.push(this);
    }
}
class TFile {
    get basename() { return this.name.replace(/\.md$/i, ""); }
    constructor(name, parent) {
        Object.assign(this, { name, parent, extension: name.split(".").pop() });
        parent.children.push(this);
    }
}
class MockElement {
    dataset = {};
    classList = { add() {} };
    createDiv() { return this; }
    buttons = {};
    empty() { this.buttons = {}; }
    createSpan() { return this; }
    createEl(tag, options) {
        if (tag === "button") {
            const key = options.text ?? options.attr.title;
            return this.buttons[key] = { setAttribute() {}, createSpan() {} };
        }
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
    async loadData() { return this.saved; }
    async saveData(data) { this.saved = data; }
    registerDomEvent(target, type, fn, options) { target.addEventListener(type, fn, options); }
    registerView(type, factory) { this.factory = factory; }
    addCommand(command) { this.open = command.callback; }
}
module.exports = { setIcon() {}, Plugin, TFile, TFolder, ItemView };
