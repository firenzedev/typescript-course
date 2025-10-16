import dateFormat from "dateformat";
import { Status, type Order, type OrderId } from "./models.js";
import { Printer } from "./Printer.js";
import { EventManager } from "./eventManager.js";
import { OrderNotFound, type Result } from "./errors/orderErrors.js";

export class OrderManager {
  private orders: Order[] = [];

  constructor(orders: Order[]) {
    this.orders = orders;
  }

  cancelOrder(orderId: OrderId): Result {
    const found = this.orders.find((order) => order.id === orderId);
    if (!found) {
      return {
        success: false,
        error: new OrderNotFound(orderId),
      };
    }
    found.status = Status.Cancelled;
    return {
      success: true,
      data: found,
    };
  }
  private eventManager = new EventManager();

  addOrder(order: Order) {
    this.orders.push(order);
    this.eventManager.emit(EventManager.orderCreated(order.id));
  }

  serveOrder(id: OrderId) {
    const order = this.orders.find((o: Order) => o.id === id);
    if (order) {
      order.status = Status.Served;
      this.eventManager.emit(EventManager.orderServed(order.id));
    }
  }

  printOrders() {
    const printed = this.orders
      .map((order) => new Printer(order).print())
      .join("\n\n--------------\n");
    console.log(`ORDERS: \n\n${printed}\n`);
  }
}
