import dateFormat from "dateformat";
import { Status, type Order, type OrderId } from "./models.js";
import { Printer } from "./Printer.js";
import { EventManager } from "./eventManager.js";
import { OrderNotFound, type Result } from "./errors/orderErrors.js";
import { createOrderId } from "./utils.js";

export type CreateOrderData = Omit<Order, "id" | "status">;

type ActiveStatus = Exclude<Status, Status.Cancelled>;
type FinalStatus = Extract<Status, Status.Served | Status.Cancelled>;

export class OrderManager {
  private orders: Order[] = [];

  constructor(orders: Order[]) {
    this.orders = orders;
  }

  getOrder(orderId: OrderId): Result<Order, OrderNotFound> {
    const found = this.orders.find((order) => order.id === orderId);
    if (!found) {
      return {
        success: false,
        error: new OrderNotFound(orderId),
      };
    }
    return {
      success: true,
      data: found,
    };
  }

  cancelOrder(orderId: OrderId): Result<Order, OrderNotFound> {
    const found = this.getOrder(orderId);
    if (found.success) {
      found.data.status = Status.Cancelled;
    }
    return found;
  }
  private eventManager = new EventManager();

  addOrder(order: CreateOrderData): Order {
    const newOrder: Order = {
      ...order,
      id: createOrderId(Math.random()),
      status: Status.Pending,
    };
    this.orders.push(newOrder);
    this.eventManager.emit("orderCreated", newOrder);
    return newOrder;
  }

  serveOrder(id: OrderId): Result<undefined, OrderNotFound> {
    const order = this.orders.find((o: Order) => o.id === id);
    if (order) {
      order.status = Status.Served;
      this.eventManager.emit("orderServed", order);
      return {
        success: true,
        data: undefined,
      };
    }
    return {
      success: false,
      error: new OrderNotFound(id),
    };
  }

  modifyOrder<K extends keyof Order>(
    orderId: OrderId,
    field: K,
    value: Order[K]
  ): Result<Order, OrderNotFound> {
    const orderResult = this.getOrder(orderId);

    if (!orderResult.success) {
      return orderResult; // Ritorna l'errore OrderNotFound
    }

    // Indexed access type: Order[K] garantisce che il valore sia del tipo corretto
    const updatedOrder = { ...orderResult.data, [field]: value };

    // Sostituisce l'ordine nell'array
    const orderIndex = this.orders.findIndex((order) => order.id === orderId);
    this.orders[orderIndex] = updatedOrder;

    return {
      success: true,
      data: updatedOrder,
    };
  }

  printOrders() {
    const printed = this.orders
      .map((order) => new Printer(order).print())
      .join("\n\n--------------\n");
    console.log(`ORDERS: \n\n${printed}\n`);
  }

  printOrder(orderId: OrderId) {
    const orderResult = this.getOrder(orderId);
    if (orderResult.success) {
      const printed = new Printer(orderResult.data).print({ brief: true });
      console.log(printed);
    } else {
      console.log(`Order with ID ${orderId} not found.`);
    }
  }

  getOrderStatusCount(): Record<string, number> {
    const statusCount: Record<string, number> = {};
    this.orders.forEach((order) => {
      statusCount[order.status] = (statusCount[order.status] || 0) + 1;
    });
    return statusCount;
  }

  getActiveOrders(): Order[] {
    return this.orders.filter((order) => order.status !== Status.Cancelled);
  }

  isOrderFinalized(status: Status): status is FinalStatus {
    return status === Status.Served || status === Status.Cancelled;
  }
}
