"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingUtils = void 0;
var ShoppingUtils;
(function (ShoppingUtils) {
    let orderCounter = 1000;
    function calculateDiscount(amount, discountPercentage) {
        return amount * discountPercentage / 100;
    }
    ShoppingUtils.calculateDiscount = calculateDiscount;
    function calculateTotal(price, quantity, discountPercentage = 0) {
        const subtotal = price * quantity;
        const discount = calculateDiscount(subtotal, discountPercentage);
        return subtotal - discount;
    }
    ShoppingUtils.calculateTotal = calculateTotal;
    function generateOrderId() {
        orderCounter++;
        return orderCounter;
    }
    ShoppingUtils.generateOrderId = generateOrderId;
})(ShoppingUtils || (exports.ShoppingUtils = ShoppingUtils = {}));
//# sourceMappingURL=ShoppingUtils.js.map