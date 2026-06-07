export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  readTime: string;
  heroImage?: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "hello-world",
    title: "Hello World",
    description:
      "Welcome to the blog. This is your first example post — replace it with your own content.",
    date: "2026-01-01",
    category: "Getting Started",
    readTime: "2 min read",
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
