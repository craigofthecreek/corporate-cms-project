const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export async function fetchFromAPI(endpoint: string) {
  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      next: { revalidate: 60 } // Next.js cache duration
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error(`Failed to fetch from CMS Backend API (${endpoint}):`, error);
    return null;
  }
}

// Fallback data for seamless builds
export const FALLBACK_BLOGS = [
  {
    id: 1,
    title: "Next-Generation Web Architectures",
    slug: "next-generation-web-architecture",
    excerpt: "Discover how modern CMS pipelines are revolutionizing high-throughput client platforms.",
    content: "Modern content management is no longer about static servers rendering raw HTML. Modern headless architectures utilize edge-computed microservices to stream hyper-optimized assets directly to clients worldwide.\n\nBy segregating the backend service, the management console, and the public storefront into clean modules, companies maximize horizontal scalability.",
    featuredImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80",
    published: true,
    createdAt: "2026-06-30T10:00:00.000Z",
    author: { name: "Apex Administrator" }
  },
  {
    id: 2,
    title: "Scaling Relational Databases Globally",
    slug: "scaling-databases-globally",
    excerpt: "Strategic practices for distributed PostgreSQL synchronization and connection pooling.",
    content: "When scaling systems globally, the single central database instance becomes a serious latency hot-spot. Implementing read replicas and localized connection pools helps minimize transactional bottlenecks in production pipelines.",
    featuredImage: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&auto=format&fit=crop&q=80",
    published: true,
    createdAt: "2026-06-29T14:30:00.000Z",
    author: { name: "Elena Editor" }
  }
];

export const FALLBACK_SERVICES = [
  {
    id: 1,
    title: "Cloud Architecture & Scale",
    slug: "cloud-architecture-consulting",
    shortDescription: "Enterprise cloud strategy utilizing modern multi-region deployment blueprints.",
    fullDescription: "Our specialists analyze your current resource footprints to draft clear multi-region migration plans. We configure container orchestration (Kubernetes, Cloud Run), establish continuous delivery paths, and structure global database routing grids to achieve high availability.",
    icon: "Cloud",
    featuredImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    title: "Custom Headless CMS Integrations",
    slug: "custom-headless-cms",
    shortDescription: "Ultra-fast web platforms decoupled for maximum editorial performance.",
    fullDescription: "We build beautiful, highly secure headless content management solutions. Decoupling your editorial desk from your user-facing storefront ensures seamless scaling, zero cold starts, and absolute protection against core code injection attacks.",
    icon: "LayoutGrid",
    featuredImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80"
  }
];

export const FALLBACK_CAREERS = [
  {
    id: 1,
    title: "Senior Full Stack Software Architect",
    slug: "senior-full-stack-engineer-prisma",
    department: "Engineering",
    location: "San Francisco, CA (Hybrid)",
    employmentType: "Full-time",
    salary: "$160,000 - $210,000",
    description: "We are seeking a seasoned engineer with deep mastery of Express, Node.js, PostgreSQL, and modern frontends to govern our core headless systems architecture.",
    requirements: "- 6+ years professional full-stack development experience\n- Strong proficiency with Prisma ORM and distributed database engines\n- Exceptional skills in TypeScript, API layout design, and security engineering\n- Direct experience crafting accessible Material UI and Tailwind administration platforms",
    published: true
  },
  {
    id: 2,
    title: "Lead Technical Product Manager",
    slug: "lead-technical-product-manager",
    department: "Product",
    location: "New York, NY (Hybrid)",
    employmentType: "Full-time",
    salary: "$140,000 - $185,000",
    description: "Collaborate with architectural engineers and content specialists to outline upcoming product releases, API expansion tracks, and developer dashboards.",
    requirements: "- 4+ years leading technical teams in developer-experience projects\n- Basic understanding of API frameworks (REST, GraphQL)\n- Excellence in agile sprints, cross-functional roadmaps, and feature specification layouts",
    published: true
  }
];
