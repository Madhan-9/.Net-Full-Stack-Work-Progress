"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_js_1 = require("./User.js");
class Admin extends User_js_1.User {
    constructor(userId, name, email, productStorage) {
        super(userId, name, email);
        this.productStorage = productStorage;
    }
    displayRole() {
        console.log(`${this.name} is an Admin.`);
        console.log(`Account Status: ${this.accountStatus}`);
    }
    addProduct(product) {
        this.productStorage.addItem(product);
        console.log(`${product.getProductName()} added successfully.`);
    }
    updateProduct(productId, productName, price) {
        const product = this.productStorage
            .getAllItems()
            .find(p => p.getProductId() === productId);
        if (product) {
            product.setProductName(productName);
            product.setPrice(price);
            console.log("Product updated successfully.");
        }
        else {
            console.log("Product not found.");
        }
    }
    deleteProduct(productId) {
        const products = this.productStorage.getAllItems();
        const index = products.findIndex(p => p.getProductId() === productId);
        if (index !== -1) {
            products.splice(index, 1);
            console.log("Product deleted successfully.");
        }
        else {
            console.log("Product not found.");
        }
    }
}
exports.Admin = Admin;
//# sourceMappingURL=Admin.js.map