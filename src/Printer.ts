import type { MenuItem, Order } from "./models.js";

export class Printer {
  private order;
  constructor(order: Order) {
    this.order = order;
  }

  print(): String {
    const order = this.order;

    const items = `${order.items
      .map((item) => this.printDetails(item))
      .join("\n* ")}`;

    return `
Order ${order.id} (${order.status})

* ${items}

Total: ${this.calculateTotal(order)}
`;
  }

  private printDetails(item: MenuItem) {
    if (this.isFood(item)) {
      return `Food: ${item.name}, Calories ${item.calories ?? "N/A"}            ${
        item.price
      }$`;
    } else {
      return `Drink: ${item.name}, Alcoholic: ${
        item.alcoholic ? "Yes" : "No"
      }             ${item.price}$`;
    }
  }

  private isFood(item: MenuItem) {
    return item.type === "Food";
  }

  private calculateTotal(order: Order) {
    return order.items.reduce((sum, item) => sum + item.price, 0);
  }
}
