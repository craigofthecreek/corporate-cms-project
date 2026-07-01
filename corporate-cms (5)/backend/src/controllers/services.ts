import { Request, Response } from 'express';
import { prisma } from '../services/db.js';

export async function getServices(req: Request, res: Response) {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const search = (req.query.search as string) || '';

    const where: any = {};
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { shortDescription: { contains: search, mode: 'insensitive' } },
        { fullDescription: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [total, services] = await Promise.all([
      prisma.services.count({ where }),
      prisma.services.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return res.json({
      services,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('getServices error:', error);
    return res.status(500).json({ error: 'Failed to retrieve services.' });
  }
}

export async function getServiceBySlugOrId(req: Request, res: Response) {
  try {
    const { idOrSlug } = req.params;
    const id = parseInt(idOrSlug);

    const service = await prisma.services.findFirst({
      where: !isNaN(id) 
        ? { id }
        : { slug: idOrSlug },
    });

    if (!service) {
      return res.status(404).json({ error: 'Service not found.' });
    }

    return res.json({ service });
  } catch (error) {
    console.error('getServiceBySlugOrId error:', error);
    return res.status(500).json({ error: 'Failed to retrieve service.' });
  }
}

export async function createService(req: Request, res: Response) {
  try {
    const { title, slug, shortDescription, fullDescription, icon, featuredImage } = req.body;

    if (!title || !slug || !shortDescription || !fullDescription) {
      return res.status(400).json({ error: 'Title, unique slug, shortDescription, and fullDescription are required.' });
    }

    const existing = await prisma.services.findUnique({
      where: { slug: slug.toLowerCase() },
    });
    if (existing) {
      return res.status(400).json({ error: 'This slug has already been taken.' });
    }

    const service = await prisma.services.create({
      data: {
        title,
        slug: slug.toLowerCase(),
        shortDescription,
        fullDescription,
        icon: icon || null,
        featuredImage: featuredImage || null,
      },
    });

    return res.status(201).json({ service });
  } catch (error) {
    console.error('createService error:', error);
    return res.status(500).json({ error: 'Failed to create service.' });
  }
}

export async function updateService(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid service ID.' });
    }

    const { title, slug, shortDescription, fullDescription, icon, featuredImage } = req.body;
    const data: any = {};
    if (title !== undefined) data.title = title;
    if (shortDescription !== undefined) data.shortDescription = shortDescription;
    if (fullDescription !== undefined) data.fullDescription = fullDescription;
    if (icon !== undefined) data.icon = icon;
    if (featuredImage !== undefined) data.featuredImage = featuredImage;
    if (slug) {
      const existing = await prisma.services.findFirst({
        where: { slug: slug.toLowerCase(), NOT: { id } },
      });
      if (existing) {
        return res.status(400).json({ error: 'This slug has already been taken.' });
      }
      data.slug = slug.toLowerCase();
    }

    const service = await prisma.services.update({
      where: { id },
      data,
    });

    return res.json({ service });
  } catch (error) {
    console.error('updateService error:', error);
    return res.status(500).json({ error: 'Failed to update service.' });
  }
}

export async function deleteService(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid service ID.' });
    }

    await prisma.services.delete({
      where: { id },
    });

    return res.json({ message: 'Service deleted successfully.' });
  } catch (error) {
    console.error('deleteService error:', error);
    return res.status(500).json({ error: 'Failed to delete service.' });
  }
}
