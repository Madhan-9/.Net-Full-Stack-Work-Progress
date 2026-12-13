import { User } from "./User.js";
import { Product } from "./Products.js";
import { ProductOperations } from "../interfaces/ProductOperations.js";
import { Storage } from "../generics/Storage.js";

export class Admin extends User implements ProductOperations {
    constructor(
        userId: number,
        name: string,
        email: string,
        private productStorage: Storage<Product>
    ) {
        super(userId, name, email);
    }

    displayRole(): void {
        console.log(`${this.name} is an Admin.`);
        console.log(`Account Status: ${this.accountStatus}`);
    }

    addProduct(product: Product): void {

        this.productStorage.addItem(product);

        console.log(`${product.getProductName()} added successfully.`);
    }

    updateProduct(
        productId: number,
        productName: string,
        price: number
    ): void {

        const product = this.productStorage
            .getAllItems()
            .find(p => p.getProductId() === productId);
        if (product) {
            product.setProductName(productName);
            product.setPrice(price);

            console.log("Product updated successfully.");
        } else {
            console.log("Product not found.");
        }
    }

    deleteProduct(productId: number): void {
        const products = this.productStorage.getAllItems();
        const index = products.findIndex(
            p => p.getProductId() === productId
        );
        if (index !== -1) {
            products.splice(index, 1);
            console.log("Product deleted successfully.");
        } else {
            console.log("Product not found.");
        }
    }
}