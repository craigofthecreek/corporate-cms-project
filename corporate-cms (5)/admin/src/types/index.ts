export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'user';
  createdAt: string;
  updatedAt: string;
}

export interface Blog {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  published: boolean;
  authorId: number;
  author?: Partial<User>;
  createdAt: string;
  updatedAt: string;
}

export interface Service {
  id: number;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  icon?: string;
  featuredImage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Career {
  id: number;
  title: string;
  slug: string;
  department: string;
  location: string;
  employmentType: string;
  salary?: string;
  description: string;
  requirements: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}
