import { Request, Response } from 'express';
import { prisma } from '../services/db.js';

export async function getCareers(req: Request, res: Response) {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const search = (req.query.search as string) || '';
    const department = (req.query.department as string) || '';
    const location = (req.query.location as string) || '';
    const publishedOnly = req.query.publishedOnly === 'true';

    const where: any = {};
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { requirements: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (department) {
      where.department = department;
    }
    if (location) {
      where.location = location;
    }
    if (publishedOnly) {
      where.published = true;
    }

    const [total, careers] = await Promise.all([
      prisma.careers.count({ where }),
      prisma.careers.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return res.json({
      careers,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('getCareers error:', error);
    return res.status(500).json({ error: 'Failed to retrieve careers.' });
  }
}

export async function getCareerBySlugOrId(req: Request, res: Response) {
  try {
    const { idOrSlug } = req.params;
    const id = parseInt(idOrSlug);

    const career = await prisma.careers.findFirst({
      where: !isNaN(id) 
        ? { id }
        : { slug: idOrSlug },
    });

    if (!career) {
      return res.status(404).json({ error: 'Career opening not found.' });
    }

    return res.json({ career });
  } catch (error) {
    console.error('getCareerBySlugOrId error:', error);
    return res.status(500).json({ error: 'Failed to retrieve career opening.' });
  }
}

export async function createCareer(req: Request, res: Response) {
  try {
    const { title, slug, department, location, employmentType, salary, description, requirements, published } = req.body;

    if (!title || !slug || !department || !location || !employmentType || !description || !requirements) {
      return res.status(400).json({ error: 'Title, unique slug, department, location, employmentType, description, and requirements are required.' });
    }

    const existing = await prisma.careers.findUnique({
      where: { slug: slug.toLowerCase() },
    });
    if (existing) {
      return res.status(400).json({ error: 'This slug has already been taken.' });
    }

    const career = await prisma.careers.create({
      data: {
        title,
        slug: slug.toLowerCase(),
        department,
        location,
        employmentType,
        salary: salary || null,
        description,
        requirements,
        published: published ?? false,
      },
    });

    return res.status(201).json({ career });
  } catch (error) {
    console.error('createCareer error:', error);
    return res.status(500).json({ error: 'Failed to create career opening.' });
  }
}

export async function updateCareer(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid career ID.' });
    }

    const { title, slug, department, location, employmentType, salary, description, requirements, published } = req.body;
    const data: any = {};
    if (title !== undefined) data.title = title;
    if (department !== undefined) data.department = department;
    if (location !== undefined) data.location = location;
    if (employmentType !== undefined) data.employmentType = employmentType;
    if (salary !== undefined) data.salary = salary;
    if (description !== undefined) data.description = description;
    if (requirements !== undefined) data.requirements = requirements;
    if (published !== undefined) data.published = published;
    if (slug) {
      const existing = await prisma.careers.findFirst({
        where: { slug: slug.toLowerCase(), NOT: { id } },
      });
      if (existing) {
        return res.status(400).json({ error: 'This slug has already been taken.' });
      }
      data.slug = slug.toLowerCase();
    }

    const career = await prisma.careers.update({
      where: { id },
      data,
    });

    return res.json({ career });
  } catch (error) {
    console.error('updateCareer error:', error);
    return res.status(500).json({ error: 'Failed to update career opening.' });
  }
}

export async function deleteCareer(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid career ID.' });
    }

    await prisma.careers.delete({
      where: { id },
    });

    return res.json({ message: 'Career opening deleted successfully.' });
  } catch (error) {
    console.error('deleteCareer error:', error);
    return res.status(500).json({ error: 'Failed to delete career opening.' });
  }
}
