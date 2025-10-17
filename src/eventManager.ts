import logger from "logger";
import type { Entity } from "./models.js";

const log = logger.createLogger("event.log");


type Action = "created" | "updated" | "served" | "cancelled";

// Template Literal Type: combina entità + azione
type EventName = `${Entity}${Capitalize<Action>}`;
// Risultato automatico:
// "orderCreated" | "orderUpdated" | "orderDeleted" | "orderServed" |
// "menuCreated" | "menuUpdated" | "menuDeleted" | "menuServed" |
// "tableCreated" | "tableUpdated" | "tableDeleted" | "tableServed" |
// "paymentCreated" | "paymentUpdated" | "paymentDeleted" | "paymentServed"

export class EventManager {
  private listeners: Map<EventName, Function[]> = new Map();

  register(eventName: EventName, callback: Function) {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, []);
    }
    this.listeners.get(eventName)!.push(callback);
  }

  emit(event: EventName, data?: unknown) {
    const callbacks = this.listeners.get(event) || [];
    callbacks.forEach((callback) => callback(data));
    log.info(`Event emitted: ${event}`, data);
  }
}
