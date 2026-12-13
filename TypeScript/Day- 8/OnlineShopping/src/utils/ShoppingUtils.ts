export namespace ShoppingUtils {
    let orderCounter = 1000;
    export function calculateDiscount(
        amount: number,
        discountPercentage: number
    ): number {
        return amount * discountPercentage / 100;
    }
    export function calculateTotal(
        price: number,
        quantity: number,
        discountPercentage: number = 0
    ): number {
        const subtotal = price * quantity;
        const discount = calculateDiscount(
            subtotal,
            discountPercentage
        );
        return subtotal - discount;
    }

    export function generateOrderId(): number {
        orderCounter++;
        return orderCounter;
    }
}