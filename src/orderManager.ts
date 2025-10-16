import dateFormat from "dateformat";
import { Status, type Order, type OrderId } from "./models.js";
import { Printer } from "./Printer.js";

export class OrderManager {
  private orders: Order[] = [];

  addOrder(order: Order) {
    this.orders.push(order);
    const now = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
    console.log(`Order created at ${now}`);
  }

  serveOrder(id: OrderId) {
    const order = this.orders.find((o: Order) => o.id === id);
    if (order) {
      order.status = Status.Served;
      const now = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
      console.log(`Order served at ${now}`);
    }
  }

  printOrders() {
    const printed = this.orders
      .map((order) => new Printer(order).print())
      .join("\n\n--------------\n");
    console.log(`ORDERS: \n\n${printed}\n`);
  }

 
}
