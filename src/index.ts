import { create } from "domain";
import type { Ok } from "./errors/orderErrors.js";
import { Menu } from "./Menu.js";
import { Status, type FoodItem, type MenuItem, type Order } from "./models.js";
import { OrderManager, type CreateOrderData } from "./orderManager.js";
import { Storage } from "./storage.js";
import { createOrderId, createTableId } from "./utils.js";
import { sendNotification } from "./notifications.js";
import { EventManager } from "./eventManager.js";

// Menu.print();

const selection = Menu.get().pizzaMargherita;

const selected = Menu.select("pizzaMargherita");
// console.log("selected item", selected);

// console.log(Menu.describeItem(selection));

const orders = Storage.readOrders();
const orderManager = new OrderManager(orders);

const id = 123;

const table1OrderData: CreateOrderData = {
  items: [
    { name: "pollo", price: 3, type: "Food" },
    { name: "coca", price: 3, type: "Drink" },
  ],
  tableId: createTableId(id)
};

const table2OrderData: CreateOrderData = {
  tableId: createTableId(id),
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
};

// orderManager.printOrders();

const order1 = orderManager.addOrder(table1OrderData);

const kitchenNotification = sendNotification('kitchen', {
  orderId: order1.id,
  items: table1OrderData.items,
  priority: 'urgent'
});
// console.log(kitchenNotification);

orderManager.addOrder(table2OrderData);
// orderManager.printOrders();

orderManager.serveOrder(order1.id);
// orderManager.printOrders();

// orderManager.cancelOrder(createOrderId(456));
orderManager.printOrder(order1.id);

// const result = orderManager.cancelOrder(createOrderId(4565));
// if (result.success) {
//   //do something
// } else {
//   //do something else
// }

// const order456 = orderManager.getOrder(createOrderId(456));
// const name = (order456 as Ok).data.items[0]!.name;
// const calories = (
//   (order456 as Ok).data.items[0]! as FoodItem
// ).calories!.toFixed(2);
// console.log(`${name} has ${calories} cal`);

// // Esempio 1: Modifica singolo campo (keyof + Indexed Access Type)
// const statusResult = orderManager.modifyOrder(createOrderId(123), "tableId", createTableId(789));
// if (statusResult.success) {
//   console.log(`Table ID aggiornato: ${statusResult.data.tableId}`);
// } else {
//   console.log(`Errore: ${statusResult.error.message}`);
// }

// // Esempio 2: Modifica tableId (Type Safety)
// const tableResult = orderManager.modifyOrder(createOrderId(456), "tableId", createTableId(999));
// if (tableResult.success) {
//   console.log(`Table ID aggiornato: ${tableResult.data.tableId}`);
// }


// // Uso pratico:
// const eventSystem = new EventManager();

// // Registrazione listener type-safe
// eventSystem.register('orderCreated', (order:any) => {
//   console.log('New order received:', order.id);
// });

// eventSystem.register('tableUpdated', (table:any) => {
//   console.log('Table status changed:', table.number);
// });

// // Emissione eventi type-safe
// eventSystem.emit('orderCreated', { id: 123, items: [] }); // ✅ Corretto
// eventSystem.emit('menuUpdated', { newItems: [] }); // ✅ Corretto

type StatusCountResult = ReturnType<typeof orderManager.getOrderStatusCount>;

const statusCount: StatusCountResult = orderManager.getOrderStatusCount();

function logStatusCount(count: StatusCountResult) {
  console.log("Order Status Count:");
  for (const [status, num] of Object.entries(count)) {
    console.log(`- ${status}: ${num}`);
  }
}

logStatusCount(statusCount);
