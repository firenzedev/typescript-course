import type { Order, OrderId } from "../models.js";

export class OrderNotFound extends Error {
  constructor(public orderId: OrderId) {
    super(`Order ${orderId} not found`);
    this.name = "OrderNotFoundError";
  }
}

export type Result =
  | { success: true; data: Order }
  | { success: false; error: OrderNotFound };
