import { Request, Response } from 'express';
import { prisma } from '../services/db.js';

export async function getBlogs(req: Request, res: Response) {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const search = (req.query.search as string) || '';
    const publishedOnly = req.query.publishedOnly === 'true';
    const sortBy = (req.query.sortBy as string) || 'createdAt';
    const sortOrder = (req.query.sortOrder as string) === 'asc' ? 'asc' : 'desc';

    const where: any = {};
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { excerpt: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (publishedOnly) {
      where.published = true;
    }

    const orderBy: any = {};
    if (['createdAt', 'updatedAt', 'title'].includes(sortBy)) {
      orderBy[sortBy] = sortOrder;
    } else {
      orderBy.createdAt = 'desc';
    }

    const [total, blogs] = await Promise.all([
      prisma.blog.count({ where }),
      prisma.blog.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        include: {
          author: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
      }),
    ]);

    return res.json({
      blogs,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('getBlogs error:', error);
    return res.status(500).json({ error: 'Failed to retrieve blog posts.' });
  }
}

export async function getBlogBySlugOrId(req: Request, res: Response) {
  try {
    const { idOrSlug } = req.params;
    const id = parseInt(idOrSlug);

    const blog = await prisma.blog.findFirst({
      where: !isNaN(id) 
        ? { id }
        : { slug: idOrSlug },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!blog) {
      return res.status(404).json({ error: 'Blog post not found.' });
    }

    return res.json({ blog });
  } catch (error) {
    console.error('getBlogBySlugOrId error:', error);
    return res.status(500).json({ error: 'Failed to retrieve blog post.' });
  }
}

export async function createBlog(req: Request, res: Response) {
  try {
    const { title, slug, excerpt, content, featuredImage, published } = req.body;
    const authorId = (req as any).user?.id;

    if (!title || !slug || !excerpt || !content) {
      return res.status(400).json({ error: 'Title, unique slug, excerpt, and content are required.' });
    }

    // Verify slug uniqueness
    const existing = await prisma.blog.findUnique({
      where: { slug: slug.toLowerCase() },
    });
    if (existing) {
      return res.status(400).json({ error: 'The slug has already been taken.' });
    }

    const blog = await prisma.blog.create({
      data: {
        title,
        slug: slug.toLowerCase(),
        excerpt,
        content,
        featuredImage: featuredImage || null,
        published: published ?? false,
        authorId,
      },
    });

    return res.status(201).json({ blog });
  } catch (error) {
    console.error('createBlog error:', error);
    return res.status(500).json({ error: 'Failed to create blog post.' });
  }
}

export async function updateBlog(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid blog post ID.' });
    }

    const { title, slug, excerpt, content, featuredImage, published } = req.body;
    const data: any = {};
    if (title !== undefined) data.title = title;
    if (excerpt !== undefined) data.excerpt = excerpt;
    if (content !== undefined) data.content = content;
    if (featuredImage !== undefined) data.featuredImage = featuredImage;
    if (published !== undefined) data.published = published;
    if (slug) {
      const existing = await prisma.blog.findFirst({
        where: { slug: slug.toLowerCase(), NOT: { id } },
      });
      if (existing) {
        return res.status(400).json({ error: 'The slug has already been taken.' });
      }
      data.slug = slug.toLowerCase();
    }

    const blog = await prisma.blog.update({
      where: { id },
      data,
    });

    return res.json({ blog });
  } catch (error) {
    console.error('updateBlog error:', error);
    return res.status(500).json({ error: 'Failed to update blog post.' });
  }
}

export async function deleteBlog(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid blog post ID.' });
    }

    await prisma.blog.delete({
      where: { id },
    });

    return res.json({ message: 'Blog post deleted successfully.' });
  } catch (error) {
    console.error('deleteBlog error:', error);
    return res.status(500).json({ error: 'Failed to delete blog post.' });
  }
}
