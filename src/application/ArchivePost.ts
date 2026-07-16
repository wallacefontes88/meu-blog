import { Result, Ok, Err } from '../domain/Result';
import { DomainEvent, PostArchivedEvent } from '../domain/DomainEvent';

export interface ArchivePostRepository {
  findById(id: string): Promise<any>;
  updateStatus(id: string, status: string): Promise<void>;
}

export interface ArchiveEventBus {
  publish(event: DomainEvent): Promise<void>;
}

export interface ArchivePostRequest {
  postId: string;
}

export class ArchivePostUseCase {
  constructor(
    private repository: ArchivePostRepository,
    private eventBus: ArchiveEventBus
  ) {}

  async execute(request: ArchivePostRequest): Promise<Result<void>> {
    try {
      // Find the post
      const post = await this.repository.findById(request.postId);
      if (!post) {
        return Err(new Error('Post not found'));
      }

      if (post.status === 'Archived') {
        return Err(new Error('Post is already archived'));
      }

      // Update status
      await this.repository.updateStatus(request.postId, 'Archived');

      // Publish domain event
      const event = new PostArchivedEvent(request.postId);
      await this.eventBus.publish(event);

      return Ok(undefined);
    } catch (error) {
      return Err(error as Error);
    }
  }
}
