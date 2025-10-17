import type { MenuItem, OrderId, Status, TableId } from "./models.js";

type NotificationTarget = "kitchen" | "waiter" | "customer" | "manager";

type NotificationData<T extends NotificationTarget> = T extends "kitchen"
  ? {
      orderId: OrderId;
      items: MenuItem[];
      specialInstructions?: string;
      priority: "normal" | "urgent";
    }
  : T extends "waiter"
  ? {
      orderId: OrderId;
      tableId: TableId;
      action: "serve" | "deliver" | "check";
    }
  : T extends "customer"
  ? {
      orderId: OrderId;
      estimatedTime: number;
      status: Status;
    }
  : T extends "manager"
  ? {
      summary: {
        totalOrders: number;
        revenue: number;
        avgWaitTime: number;
      };
    }
  : never;

export function sendNotification<T extends NotificationTarget>(
  target: T,
  data: NotificationData<T>
): string {
  switch (target) {
    case "kitchen":
      // TypeScript sa che data ha le proprietà per la cucina
      const kitchenData = data as NotificationData<"kitchen">;
      return `🍳 New order ${kitchenData.orderId}: ${kitchenData.items.length} items`;

    case "waiter":
      const waiterData = data as NotificationData<"waiter">;
      return `🍽️ Table ${waiterData.tableId}: ${waiterData.action} order ${waiterData.orderId}`;

    case "customer":
      const customerData = data as NotificationData<"customer">;
      return `📱 Your order ${customerData.orderId} is ${customerData.status}`;

    case "manager":
      const managerData = data as NotificationData<"manager">;
      return `📊 Daily summary: ${managerData.summary.totalOrders} orders`;

    default:
      return "Unknown notification";
  }
}
