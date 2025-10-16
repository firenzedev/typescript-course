export type OrderId = number;
type OrderStatus = "Pending" | "Served" | "Cancelled";

type ItemType = "Food" | "Drink";

interface Item {
  name: string;
  type: ItemType;
  price: number;
}


interface FoodItem extends Item {
  type: "Food";
  calories?: number;
}

interface DrinkItem extends Item {
  type: "Drink";
  alcoholic?: boolean;
}

export type MenuItem = FoodItem | DrinkItem

export interface Order {
  id: OrderId;
  items: MenuItem[];
  status: Status;
}

export enum Status {
  Pending = "Pending",
  Served = "served",
  Cancelled = "Cancelled",
}
