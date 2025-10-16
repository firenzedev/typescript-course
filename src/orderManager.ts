import { Status, type Order, type OrderId } from "./models.js";


export class OrderManager {
  private orders: Order[] = [];

  addOrder(order: Order) {
    this.orders.push(order);
  }

  serveOrder(id: OrderId) {
    const order = this.orders.find((o) => o.id === id);
    if (order) {
      order.status = Status.Served;
    }
  }

  printOrders() {
    const printed = this.orders
      .map(
        (order) =>
          `Order ${order.id} (${order.status})\n\t${order.items
            .map((item) => `${item.name} (${item.type}): ${item.price}$`)
            .join("\n\t")}`
      )
      .join("\n\n");
    console.log(`ORDERS: \n\n${printed}\n`);
  }
}
