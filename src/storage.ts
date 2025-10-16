import { readFileSync } from "fs";
import type { Order } from "./models.js";
export class Storage {
  static readOrders() {
    try {
      const json = readFileSync("orders.json");
      return JSON.parse(json.toString()) as Order[];
    } catch (error) {
      return [];
    }
  }
}
