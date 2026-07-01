import { Request, Response } from 'express';
import { prisma } from '../services/db.js';

export async function getAnalytics(req: Request, res: Response) {
  try {
    // 1. Content Overview (Total Blogs, Total Services, Total Careers)
    const totalBlogs = await prisma.blog.count();
    const totalServices = await prisma.services.count();
    const totalCareers = await prisma.careers.count();

    // 2. Publishing Status (Published Blogs, Draft Blogs)
    const publishedBlogs = await prisma.blog.count({ where: { published: true } });
    const draftBlogs = await prisma.blog.count({ where: { published: false } });

    // 3. Users by Role (Admins, Editors)
    const adminsCount = await prisma.user.count({ where: { role: 'admin' } });
    const editorsCount = await prisma.user.count({ where: { role: 'editor' } });
    const usersByRole = [
      { name: 'Admins', value: adminsCount },
      { name: 'Editors', value: editorsCount },
    ];

    // 4. Careers by Department
    const careers = await prisma.careers.findMany({
      select: { department: true }
    });
    const deptMap: { [key: string]: number } = {};
    careers.forEach(c => {
      const dept = c.department || 'Unspecified';
      deptMap[dept] = (deptMap[dept] || 0) + 1;
    });
    const careersByDepartment = Object.entries(deptMap).map(([name, count]) => ({
      name,
      count
    }));

    // 5. Content Growth (Line Chart)
    const blogTimes = await prisma.blog.findMany({ select: { createdAt: true } });
    const serviceTimes = await prisma.services.findMany({ select: { createdAt: true } });
    const careerTimes = await prisma.careers.findMany({ select: { createdAt: true } });

    const growthMap: { [key: string]: { blogs: number; services: number; careers: number; total: number } } = {};

    const addTime = (date: Date, type: 'blogs' | 'services' | 'careers') => {
      const monthStr = date.toISOString().substring(0, 7); // "YYYY-MM"
      if (!growthMap[monthStr]) {
        growthMap[monthStr] = { blogs: 0, services: 0, careers: 0, total: 0 };
      }
      growthMap[monthStr][type]++;
      growthMap[monthStr].total++;
    };

    blogTimes.forEach(b => addTime(b.createdAt, 'blogs'));
    serviceTimes.forEach(s => addTime(s.createdAt, 'services'));
    careerTimes.forEach(c => addTime(c.createdAt, 'careers'));

    // Sort months chronologically
    const sortedMonths = Object.keys(growthMap).sort();
    
    const contentGrowth = sortedMonths.map(month => {
      const [year, m] = month.split('-');
      const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const formattedMonth = `${monthNames[parseInt(m, 10) - 1]} ${year}`;
      return {
        month: formattedMonth,
        rawMonth: month,
        Blogs: growthMap[month].blogs,
        Services: growthMap[month].services,
        Careers: growthMap[month].careers,
        Total: growthMap[month].total,
      };
    });

    return res.status(200).json({
      success: true,
      data: {
        contentOverview: {
          totalBlogs,
          totalServices,
          totalCareers,
        },
        publishingStatus: {
          published: publishedBlogs,
          draft: draftBlogs,
        },
        usersByRole,
        careersByDepartment,
        contentGrowth,
      }
    });

  } catch (error) {
    console.error('Analytics controller error:', error);
    return res.status(500).json({ error: 'Failed to retrieve analytics data.' });
  }
}
