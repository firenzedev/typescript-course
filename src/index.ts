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

// const order:Order = {
//     id: 123,
//     items: [],
//     status: Status.Pending
// }

// console.log(order)