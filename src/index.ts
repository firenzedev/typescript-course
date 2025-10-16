import { Status, type Order } from "./models.js";
import { OrderManager } from "./orderManager.js";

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
    { name: "Carbonara", price: 12.5, type: "Food" },
    { name: "Vino biano", price: 7, type: "Drink" },
  ],
  status: Status.Pending,
};

orderManager.printOrders();

orderManager.addOrder(table1Order);
orderManager.addOrder(table2Order);
orderManager.printOrders();

orderManager.serveOrder(123)
orderManager.printOrders();


// type SpecialItem = Item & { specialInstructions?: string };

// type AnyItem = Item | SpecialItem;
