export class Storage<T> {
    private items: T[] = [];
    addItem(item: T): void {
        this.items.push(item);
    }

    getItem(index: number): T {
        if (index < 0 || index >= this.items.length) {
            throw new Error("Invalid index.");
        }
        const item = this.items[index];

        if (item === undefined) {
            throw new Error("Item not found.");
        }
        return item;
    }

    getAllItems(): T[] {
        return this.items;
    }
}
