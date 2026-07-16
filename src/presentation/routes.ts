import { Express, Request, Response } from 'express';
import { CreatePostUseCase } from '../application/CreatePost';
import { PublishPostUseCase } from '../application/PublishPost';
import { AddRevisionUseCase } from '../application/AddRevision';
import { ArchivePostUseCase } from '../application/ArchivePost';
import { PrismaRepository } from '../infrastructure/PrismaRepository';
import { SimpleEventBus } from '../infrastructure/SimpleEventBus';

const repository = new PrismaRepository();
const eventBus = new SimpleEventBus();

const createPostUseCase = new CreatePostUseCase(repository, eventBus);
const publishPostUseCase = new PublishPostUseCase(repository, eventBus);
const addRevisionUseCase = new AddRevisionUseCase(repository);
const archivePostUseCase = new ArchivePostUseCase(repository, eventBus);

export function setupRoutes(app: Express): void {
  // Create a new post
  app.post('/posts', async (req: Request, res: Response) => {
    try {
      const { postId, authorId, title, slug, blocks } = req.body;

      if (!postId || !authorId || !blocks || !Array.isArray(blocks)) {
        return res.status(400).json({
          error: 'Missing required fields: postId, authorId, blocks (array)',
        });
      }

      const result = await createPostUseCase.execute({
        postId,
        authorId,
        title: title || 'Untitled',
        slug: slug || 'untitled',
        blocks,
      });

      if (!result.ok) {
        return res.status(400).json({ error: result.error.message });
      }

      res.status(201).json({
        message: 'Post created successfully',
        postId,
      });
    } catch (error) {
      console.error('Error creating post:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Publish a post
  app.post('/posts/:postId/publish', async (req: Request, res: Response) => {
    try {
      const { postId } = req.params;

      const result = await publishPostUseCase.execute({ postId });

      if (!result.ok) {
        return res.status(400).json({ error: result.error.message });
      }

      res.status(200).json({
        message: 'Post published successfully',
        postId,
      });
    } catch (error) {
      console.error('Error publishing post:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Add revision to a post
  app.post('/posts/:postId/revisions', async (req: Request, res: Response) => {
    try {
      const { postId } = req.params;
      const { revisionId, authorId, title, slug, blocks } = req.body;

      if (!revisionId || !authorId || !title || !slug || !blocks) {
        return res.status(400).json({
          error: 'Missing required fields: revisionId, authorId, title, slug, blocks',
        });
      }

      const result = await addRevisionUseCase.execute({
        postId,
        revisionId,
        authorId,
        title,
        slug,
        blocks,
      });

      if (!result.ok) {
        return res.status(400).json({ error: result.error.message });
      }

      res.status(201).json({
        message: 'Revision added successfully',
        postId,
        revisionId,
      });
    } catch (error) {
      console.error('Error adding revision:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Archive a post
  app.post('/posts/:postId/archive', async (req: Request, res: Response) => {
    try {
      const { postId } = req.params;

      const result = await archivePostUseCase.execute({ postId });

      if (!result.ok) {
        return res.status(400).json({ error: result.error.message });
      }

      res.status(200).json({
        message: 'Post archived successfully',
        postId,
      });
    } catch (error) {
      console.error('Error archiving post:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Get post by ID
  app.get('/posts/:postId', async (req: Request, res: Response) => {
    try {
      const { postId } = req.params;

      const post = await repository.findById(postId);

      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }

      res.status(200).json(post);
    } catch (error) {
      console.error('Error fetching post:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  // Health check
  app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({ status: 'ok' });
  });
}
