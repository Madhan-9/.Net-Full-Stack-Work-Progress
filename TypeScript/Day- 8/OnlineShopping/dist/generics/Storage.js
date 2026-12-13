"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Storage = void 0;
class Storage {
    constructor() {
        this.items = [];
    }
    addItem(item) {
        this.items.push(item);
    }
    getItem(index) {
        if (index < 0 || index >= this.items.length) {
            throw new Error("Invalid index.");
        }
        const item = this.items[index];
        if (item === undefined) {
            throw new Error("Item not found.");
        }
        return item;
    }
    getAllItems() {
        return this.items;
    }
}
exports.Storage = Storage;
//# sourceMappingURL=Storage.js.map