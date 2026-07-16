export interface DomainEvent {
  eventId: string;
  occurredOn: Date;
  getAggregateId(): string;
}

export class BlogPostCreatedEvent implements DomainEvent {
  eventId: string;
  occurredOn: Date;

  constructor(
    private postId: string,
    private authorId: string,
    eventId?: string,
    occurredOn?: Date
  ) {
    this.eventId = eventId || `event-${Date.now()}`;
    this.occurredOn = occurredOn || new Date();
  }

  getAggregateId(): string {
    return this.postId;
  }

  getPostId(): string {
    return this.postId;
  }

  getAuthorId(): string {
    return this.authorId;
  }
}

export class PostPublishedEvent implements DomainEvent {
  eventId: string;
  occurredOn: Date;

  constructor(
    private postId: string,
    eventId?: string,
    occurredOn?: Date
  ) {
    this.eventId = eventId || `event-${Date.now()}`;
    this.occurredOn = occurredOn || new Date();
  }

  getAggregateId(): string {
    return this.postId;
  }

  getPostId(): string {
    return this.postId;
  }
}

export class PostArchivedEvent implements DomainEvent {
  eventId: string;
  occurredOn: Date;

  constructor(
    private postId: string,
    eventId?: string,
    occurredOn?: Date
  ) {
    this.eventId = eventId || `event-${Date.now()}`;
    this.occurredOn = occurredOn || new Date();
  }

  getAggregateId(): string {
    return this.postId;
  }

  getPostId(): string {
    return this.postId;
  }
}
