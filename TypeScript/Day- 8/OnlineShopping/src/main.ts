import { Product } from "./models/Products";
import { Customer } from "./models/Customer.js";
import { Admin } from "./models/Admin.js";
import { Storage } from "./generics/Storage.js";
import { Order } from "./models/Order.js";
import { ShoppingUtils } from "./utils/ShoppingUtils.js";

const productStorage = new Storage<Product>();
const customerStorage = new Storage<Customer>();
const orderStorage = new Storage<Order>();
const product1 = new Product(101, "Laptop", 50000);
const product2 = new Product(102, "Mobile", 20000);
const product3 = new Product(103, "Headphones", 2000);
const admin = new Admin(
    1,
    "lakshman",
    "lakshman@gmail.com",
    productStorage
);

admin.login();
admin.displayRole();
admin.addProduct(product1);
admin.addProduct(product2);
admin.addProduct(product3);
admin.updateProduct(103, "Wireless Headphones", 2500);

const customer = new Customer(
    2,
    "madhan",
    "madhan@gmail.com",
    productStorage,
    orderStorage
);

customerStorage.addItem(customer);
customer.login();
customer.displayRole();
customer.viewProducts();
customer.placeOrder("Laptop");
customer.placeOrder("Mobile", 2);
customer.placeOrder("Wireless Headphones", 3, "SAVE10");
orderStorage.getAllItems().forEach(order => {
    console.log(order);
});

console.log(
    "Discount:",
    ShoppingUtils.calculateDiscount(5000, 10)
);
console.log(
    "Total:",
    ShoppingUtils.calculateTotal(5000, 2, 10)
);
admin.deleteProduct(102);
customer.viewProducts();
console.log("Total Products:", productStorage.getAllItems().length);
console.log("Total Customers:", customerStorage.getAllItems().length);
console.log("Total Orders:", orderStorage.getAllItems().length);