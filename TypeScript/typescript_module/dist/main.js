import { callUsers } from "./model/Users.js";
import { Product } from "./model/Product.js";
import { Orders } from "./model/Orders.js";
let user = callUsers({ name: "madhan", phoneNo: 9876543210, age: 21, email: "madhan@gmail.com", address: "gudlavalleru" });
console.log(user);
class Display extends Product {
    static callProductProperties() {
        let p1 = new Product({ name: "laptop", brand: "Hp", price: 40000 });
        console.log(p1.getProducts());
        p1.productDetails.name = "Mobile";
        p1.productDetails.brand = "Realme";
        console.log("updated Product Name:", p1.getProducts());
    }
}
Display.callProductProperties();
class DisplayOrders extends Orders {
    static callOrderProperties() {
        let o1 = new DisplayOrders({ order_id: 101, order_status: "Delivered", order_details: "Laptop", userid: 1, delivery_address: "Gudlavalleru" });
        console.log(o1.getOrders());
        o1.orderDetails.order_status = "Shipped";
        console.log("Updated Order Details:", o1.getOrders());
    }
}
DisplayOrders.callOrderProperties();
import { Employee } from "./decorator/AuthUser.js";
let emp1 = new Employee();
emp1.login("madhan@gmail.com", "madhan");
//# sourceMappingURL=main.js.map