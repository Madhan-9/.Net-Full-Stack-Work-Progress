import { Product } from "../models/Products.js";
export interface ProductOperations {
    addProduct(product: Product): void;
    updateProduct(productId: number, productName: string, price: number): void;
    deleteProduct(productId: number): void;
}
//# sourceMappingURL=ProductOperations.d.ts.map