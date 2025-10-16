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

const orders: Order[] = [];

enum Status {
  Pending = "Pending",
  Served = "served",
  Cancelled = "Cancelled",
}

const order: Order = {
  id: 123,
  items: [
    { name: "pollo", price: 3, type: "Food" },
    { name: "coca", price: 3, type: "Drink" },
  ],
  status: Status.Pending,
};

function addOrder(order: Order) {
  orders.push(order);
}

function serveOrder(id: OrderId) {
  const order = orders.find((o) => o.id === id);
  if (order) {
    order.status = Status.Served;
  }
}

function printOrders() {
  const printed = orders
    .map(
      (order) =>
        `Order ${order.id} (${order.status})\n\t${order.items
          .map((item) => `${item.name} (${item.type}): ${item.price}$`)
          .join("\n\t")}`
    )
    .join("\n\n");
  console.log(`ORDERS: \n\n${printed}\n`);
}

// addOrder(order);
// addOrder(order);

// printOrders();

type SpecialItem = Item & { specialInstructions?: string };

type AnyItem = Item | SpecialItem;
