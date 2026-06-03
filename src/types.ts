export type AppRoute =
  | 'home'
  | 'trademarks'
  | 'copyright'
  | 'patents'
  | 'global-tm'
  | 'business-setup'
  | 'accellx'
  | 'blog'
  | 'about'
  | 'contact'
  | 'utility';

export interface BlogPost {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string; // Markdown or rich HTML string
  date: string;
  author: string;
  authorRole: string;
  readTime: string;
  icon: string | any;
  tags: string[];
}

export interface ClientReview {
  stars: number;
  text: string;
  author: string;
  business: string;
  avatarChar: string;
}

export interface JobOpening {
  title: string;
  type: string;
  location: string;
  department: string;
  description: string;
  requirements: string[];
}

export interface LeadSubmission {
  name: string;
  mobile: string;
  email?: string;
  service: string;
  message?: string;
}
