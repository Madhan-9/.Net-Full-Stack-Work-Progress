import { User } from "./User.js";
import { Product } from "./Products.js";
import { Order } from "./Order.js";
import { Storage } from "../generics/Storage.js";
export declare class Customer extends User {
    private productStorage;
    private orderStorage;
    constructor(userId: number, name: string, email: string, productStorage: Storage<Product>, orderStorage: Storage<Order>);
    displayRole(): void;
    viewProducts(): void;
    placeOrder(productName: string): void;
    placeOrder(productName: string, quantity: number): void;
    placeOrder(productName: string, quantity: number, couponCode: string): void;
}
//# sourceMappingURL=Customer.d.ts.map