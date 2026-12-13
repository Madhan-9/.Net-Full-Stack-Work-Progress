"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const User_js_1 = require("./User.js");
const ShoppingUtils_js_1 = require("../utils/ShoppingUtils.js");
class Customer extends User_js_1.User {
    constructor(userId, name, email, productStorage, orderStorage) {
        super(userId, name, email);
        this.productStorage = productStorage;
        this.orderStorage = orderStorage;
    }
    displayRole() {
        console.log(`${this.name} is a Customer.`);
    }
    viewProducts() {
        console.log("\nAvailable Products:");
        this.productStorage.getAllItems().forEach(product => {
            product.displayProduct();
        });
    }
    placeOrder(productName, quantity = 1, couponCode) {
        const product = this.productStorage
            .getAllItems()
            .find(p => p.getProductName().toLowerCase() === productName.toLowerCase());
        if (!product) {
            console.log("Product not found.");
            return;
        }
        if (!Number.isInteger(quantity) || quantity <= 0) {
            console.log("Quantity must be a positive integer.");
            return;
        }
        const price = product.getPrice();
        let discount = 0;
        if (couponCode === "SAVE10") {
            discount = 10;
        }
        const total = ShoppingUtils_js_1.ShoppingUtils.calculateTotal(price, quantity, discount);
        const order = {
            orderId: ShoppingUtils_js_1.ShoppingUtils.generateOrderId(),
            customerName: this.name,
            productName: productName,
            quantity: quantity,
            totalAmount: total,
            status: "Order Placed"
        };
        this.orderStorage.addItem(order);
        console.log("\nOrder Details:");
        console.log("Customer:", this.name);
        console.log("Product:", productName);
        console.log("Quantity:", quantity);
        console.log("Coupon:", couponCode ?? "No coupon");
        console.log("Total Amount: ₹" + total);
        console.log("Order ID:", order.orderId);
        console.log("Status:", order.status);
    }
}
exports.Customer = Customer;
//# sourceMappingURL=Customer.js.map