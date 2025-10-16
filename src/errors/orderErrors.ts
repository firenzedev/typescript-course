import type { Order, OrderId } from "../models.js";

export class OrderNotFound extends Error {
  constructor(public orderId: OrderId) {
    super(`Order ${orderId} not found`);
    this.name = "OrderNotFoundError";
  }
}

export type Ok = { success: true; data: Order };

export type Ko = { success: false; error: OrderNotFound };

export type Result = Ok | Ko;
