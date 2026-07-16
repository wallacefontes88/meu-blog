import { PrismaClient } from '@prisma/client';
import { BlogPostRepository } from '../application/CreatePost';
import { PublishPostRepository } from '../application/PublishPost';
import { AddRevisionRepository } from '../application/AddRevision';
import { ArchivePostRepository } from '../application/ArchivePost';

const prisma = new PrismaClient();

export class PrismaRepository implements BlogPostRepository, PublishPostRepository, AddRevisionRepository, ArchivePostRepository {
  async save(id: string, authorId: string, blocks: string[]): Promise<void> {
    await prisma.blogPost.create({
      data: {
        id,
        authorId,
        status: 'Draft',
        revisions: {
          create: {
            id: `rev-${Date.now()}`,
            authorId,
            title: 'Untitled',
            slug: 'untitled',
            blocks: JSON.stringify(blocks),
          },
        },
      },
    });
  }

  async findById(id: string): Promise<any> {
    return await prisma.blogPost.findUnique({
      where: { id },
      include: { revisions: true },
    });
  }

  async updateStatus(id: string, status: string): Promise<void> {
    await prisma.blogPost.update({
      where: { id },
      data: { status },
    });
  }

  async addRevision(
    postId: string,
    revisionId: string,
    title: string,
    slug: string,
    blocks: string[]
  ): Promise<void> {
    await prisma.revision.create({
      data: {
        id: revisionId,
        postId,
        authorId: 'system',
        title,
        slug,
        blocks: JSON.stringify(blocks),
      },
    });
  }
}

export const getRepository = (): PrismaRepository => {
  return new PrismaRepository();
};
