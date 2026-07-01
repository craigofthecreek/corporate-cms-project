import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Hash Admin/Editor passwords
  const adminPassword = await bcrypt.hash('admin123', 10);
  const editorPassword = await bcrypt.hash('editor123', 10);

  // 1. Create Users
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin123@gmail.com' },
    update: {},
    create: {
      name: 'Apex Administrator',
      email: 'admin123@gmail.com',
      password: adminPassword,
      role: 'admin',
    },
  });

  const userEmailAdmin = await prisma.user.upsert({
    where: { email: 'aminashabbir256@gmail.com' },
    update: {},
    create: {
      name: 'Amina Shabbir',
      email: 'aminashabbir256@gmail.com',
      password: adminPassword,
      role: 'admin',
    },
  });

  const editorUser = await prisma.user.upsert({
    where: { email: 'editor123@gmail.com' },
    update: {},
    create: {
      name: 'Elena Editor',
      email: 'editor123@gmail.com',
      password: editorPassword,
      role: 'editor',
    },
  });

  console.log('Seeded users:', { adminUser: adminUser.email, userEmailAdmin: userEmailAdmin.email, editorUser: editorUser.email });

  // 2. Create Blog posts
  const blog1 = await prisma.blog.upsert({
    where: { slug: 'next-generation-web-architecture' },
    update: {},
    create: {
      title: 'Next-Generation Web Architectures',
      slug: 'next-generation-web-architecture',
      excerpt: 'Discover how modern CMS pipelines are revolutionizing high-throughput client platforms.',
      content: '## The Evolution of the Web\n\nModern content management is no longer about static servers rendering raw HTML. Modern headless architectures utilize edge-computed microservices to stream hyper-optimized assets directly to clients worldwide.\n\n### Why Separation Matters\n\nBy segregating the backend service, the management console, and the public storefront into clean modules, companies maximize horizontal scalability and avoid single-point-of-failures.',
      featuredImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
      published: true,
      authorId: adminUser.id,
    },
  });

  const blog2 = await prisma.blog.upsert({
    where: { slug: 'scaling-databases-globally' },
    update: {},
    create: {
      title: 'Scaling Relational Databases Globally',
      slug: 'scaling-databases-globally',
      excerpt: 'Strategic practices for distributed PostgreSQL synchronization and connection pooling.',
      content: '## Database Bottlenecks\n\nWhen scaling systems globally, the single central database instance becomes a serious latency hot-spot. Implementing read replicas and localized connection pools helps minimize transactional bottlenecks in production pipelines.',
      featuredImage: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&auto=format&fit=crop&q=80',
      published: true,
      authorId: editorUser.id,
    },
  });

  // 3. Create Services
  await prisma.services.upsert({
    where: { slug: 'cloud-architecture-consulting' },
    update: {},
    create: {
      title: 'Cloud Architecture & Scale',
      slug: 'cloud-architecture-consulting',
      shortDescription: 'Enterprise cloud strategy utilizing modern multi-region deployment blueprints.',
      fullDescription: 'Our specialists analyze your current resource footprints to draft clear multi-region migration plans. We configure container orchestration (Kubernetes, Cloud Run), establish continuous delivery paths, and structure global database routing grids to achieve high availability.',
      icon: 'Cloud',
      featuredImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    },
  });

  await prisma.services.upsert({
    where: { slug: 'custom-headless-cms' },
    update: {},
    create: {
      title: 'Custom Headless CMS Integrations',
      slug: 'custom-headless-cms',
      shortDescription: 'Ultra-fast web platforms decoupled for maximum editorial performance.',
      fullDescription: 'We build beautiful, highly secure headless content management solutions. Decoupling your editorial desk from your user-facing storefront ensures seamless scaling, zero cold starts, and absolute protection against core code injection attacks.',
      icon: 'LayoutGrid',
      featuredImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
    },
  });

  // 4. Create Careers
  await prisma.careers.upsert({
    where: { slug: 'senior-full-stack-engineer-prisma' },
    update: {},
    create: {
      title: 'Senior Full Stack Software Architect',
      slug: 'senior-full-stack-engineer-prisma',
      department: 'Engineering',
      location: 'San Francisco, CA (Hybrid)',
      employmentType: 'Full-time',
      salary: '$160,000 - $210,000',
      description: 'We are seeking a seasoned engineer with deep mastery of Express, Node.js, PostgreSQL, and modern frontends to govern our core headless systems architecture.',
      requirements: '- 6+ years professional full-stack development experience\n- Strong proficiency with Prisma ORM and distributed database engines\n- Exceptional skills in TypeScript, API layout design, and security engineering\n- Direct experience crafting accessible Material UI and Tailwind administration platforms',
      published: true,
    },
  });

  await prisma.careers.upsert({
    where: { slug: 'lead-technical-product-manager' },
    update: {},
    create: {
      title: 'Lead Technical Product Manager',
      slug: 'lead-technical-product-manager',
      department: 'Product',
      location: 'New York, NY (Hybrid)',
      employmentType: 'Full-time',
      salary: '$140,000 - $185,000',
      description: 'Collaborate with architectural engineers and content specialists to outline upcoming product releases, API expansion tracks, and developer dashboards.',
      requirements: '- 4+ years leading technical teams in developer-experience projects\n- Basic understanding of API frameworks (REST, GraphQL)\n- Excellence in agile sprints, cross-functional roadmaps, and feature specification layouts',
      published: true,
    },
  });

  console.log('Seed operations completed successfully.');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
