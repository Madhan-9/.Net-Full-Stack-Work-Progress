import { OrdersType } from "../types/OrdersType.js";

export class Orders {
    orderDetails: OrdersType;

    protected constructor(orderDetails: OrdersType) {
        this.orderDetails = orderDetails;
    }

    getOrders(): OrdersType {
        return this.orderDetails;
    }
}