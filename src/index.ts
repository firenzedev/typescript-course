import { Status, type MenuItem, type Order } from "./models.js";
import { OrderManager } from "./orderManager.js";
import { applyDiscount } from "./utils.js";




const orderManager = new OrderManager();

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
    { name: "Vino biano", price: 7, type: "Drink", alcoholic: true, specialInstructions: "Service freddo" },
  ],
  status: Status.Pending,
};

orderManager.printOrders();

orderManager.addOrder(table1Order);
orderManager.addOrder(table2Order);
orderManager.printOrders();

orderManager.serveOrder(123);
orderManager.printOrders();

const pasta: MenuItem = { name: "Pasta", price: 10, type: "Food" };
const discount = applyDiscount(pasta, 0.1);
console.log("discounted pasta", discount, "$");



// type SpecialItem = Item & { specialInstructions?: string };

// type AnyItem = Item | SpecialItem;
