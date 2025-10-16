type OrderId = number;
type OrderStatus = "Pending" | "Served" | "Cancelled";

type ItemType = "Food" | "Drink";

let status: OrderStatus = "Pending";
let type: ItemType = "Food";

interface Item {
  name: string;
  type: ItemType;
  price: number;
}

interface Order {
  id: OrderId;
  items: Item[];
  status: Status;
}

enum Status {
  Pending = "Pending",
  Served = "served",
  Cancelled = "Cancelled",
}

class OrderManager {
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
