import { DomainEvent } from '../domain/DomainEvent';

export interface EventHandler {
  handle(event: DomainEvent): Promise<void>;
}

export class SimpleEventBus {
  private handlers: Map<string, EventHandler[]> = new Map();

  subscribe(eventType: string, handler: EventHandler): void {
    if (!this.handlers.has(eventType)) {
      this.handlers.set(eventType, []);
    }
    this.handlers.get(eventType)!.push(handler);
  }

  async publish(event: DomainEvent): Promise<void> {
    const eventType = event.constructor.name;
    const handlers = this.handlers.get(eventType) || [];

    for (const handler of handlers) {
      await handler.handle(event);
    }
  }
}

export const getEventBus = (): SimpleEventBus => {
  return new SimpleEventBus();
};
