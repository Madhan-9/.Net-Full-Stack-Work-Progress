import { User } from "./User.js";
import { Product } from "./Products.js";
import { Order } from "./Order.js";
import { Storage } from "../generics/Storage.js";
import { ShoppingUtils } from "../utils/ShoppingUtils.js";

export class Customer extends User {

    constructor(
        userId: number,
        name: string,
        email: string,
        private productStorage: Storage<Product>,
        private orderStorage: Storage<Order>
    ) {
        super(userId, name, email);
    }

    displayRole(): void {
        console.log(`${this.name} is a Customer.`);
    }

    viewProducts(): void {

        console.log("\nAvailable Products:");

        this.productStorage.getAllItems().forEach(product => {
            product.displayProduct();
        });
    }
    placeOrder(productName: string): void;
    placeOrder(productName: string, quantity: number): void;
    placeOrder(
        productName: string,
        quantity: number,
        couponCode: string
    ): void;
    placeOrder(
        productName: string,
        quantity: number = 1,
        couponCode?: string
    ): void {

        const product = this.productStorage
            .getAllItems()
            .find(p =>
                p.getProductName().toLowerCase() === productName.toLowerCase()
            );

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

        const total = ShoppingUtils.calculateTotal(
            price,
            quantity,
            discount
        );

        const order: Order = {
            orderId: ShoppingUtils.generateOrderId(),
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