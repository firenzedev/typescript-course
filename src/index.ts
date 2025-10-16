import type { Ok } from "./errors/orderErrors.js";
import { Menu } from "./Menu.js";
import { Status, type FoodItem, type MenuItem, type Order } from "./models.js";
import { OrderManager } from "./orderManager.js";
import { Storage } from "./storage.js";

Menu.print();

const selection = Menu.get().pizzaMargherita;

const selected = Menu.select("pizzaMargherita");
console.log("selected item", selected);

console.log(Menu.describeItem(selection));

const orders = Storage.readOrders();
const orderManager = new OrderManager(orders);

const table1Order: Order = {
  id: 123,
  items: [
    { name: "pollo", price: 3, type: "Food" },
    { name: "coca", price: 3, type: "Drink" },
  ],
  status: Status.Pending,
};

const table2Order: Order = {
  id: 456,
  items: [
    { name: "Carbonara", price: 12.5, type: "Food", calories: 950 },
    {
      name: "Vino biano",
      price: 7,
      type: "Drink",
      alcoholic: true,
      specialInstructions: "Service freddo",
    },
  ],
  status: Status.Pending,
};

// orderManager.printOrders();

orderManager.addOrder(table1Order);
orderManager.addOrder(table2Order);
// orderManager.printOrders();

orderManager.serveOrder(123);
// orderManager.printOrders();

orderManager.cancelOrder(456);
// orderManager.printOrders();

// const result = orderManager.cancelOrder(4565);
// if (result.success) {
//   //do something
// } else {
//   //do something else
// }

// const order456 = orderManager.getOrder(456);
// const name = (order456 as Ok).data.items[0]!.name;
// const calories = (
//   (order456 as Ok).data.items[0]! as FoodItem
// ).calories!.toFixed(2);
// console.log(`${name} has ${calories} cal`);
