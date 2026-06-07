import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { BLOG_POSTS, getBlogPost } from "@/lib/blog-posts";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

const MDX_MODULES: Record<
  string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  () => Promise<{ default: React.ComponentType<{ components?: Record<string, any> }> }>
> = {
  "hello-world": () => import("@/content/blog/en/hello-world.mdx"),
};

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  const importFn = MDX_MODULES[slug];
  if (!post || !importFn) notFound();

  const { default: Content } = await importFn();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: post.title, href: `/blog/${slug}` },
  ];

  return (
    <>
      <div className="bg-limestone-100 border-b border-line py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Breadcrumb items={breadcrumbs} />
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 py-16">
        {/* Header */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2 py-1 rounded-full bg-emerald-50 text-emerald-500 text-xs font-semibold">
              {post.category}
            </span>
            <span className="text-ink-300 text-xs">{post.readTime}</span>
            <span className="text-ink-300 text-xs">
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
          <h1 className="font-display text-5xl text-ink-900 font-semibold mb-6">
            {post.title}
          </h1>
          <p className="text-xl text-ink-600">{post.description}</p>
        </header>

        {/* MDX content */}
        <div className="blog-prose prose prose-lg max-w-none prose-headings:font-display prose-headings:font-semibold prose-h2:font-bold prose-h2:text-ink-900 prose-h3:text-ink-900 prose-p:text-ink-600 prose-li:text-ink-600 prose-strong:text-ink-900 prose-a:text-emerald-500 prose-a:underline hover:prose-a:text-emerald-700 prose-blockquote:border-emerald-500 prose-blockquote:bg-emerald-50 prose-blockquote:rounded-xl prose-blockquote:py-1 prose-blockquote:px-2 prose-blockquote:not-italic prose-hr:border-line">
          <Content components={{ YouTubeEmbed }} />
        </div>

        {/* CTA */}
        <div className="mt-10 rounded-2xl bg-emerald-50 border border-emerald-500/20 p-8 text-center">
          <h2 className="font-display text-2xl text-ink-900 font-semibold mb-2">
            Want to get in touch?
          </h2>
          <p className="text-ink-600 mb-6">
            We&apos;d love to hear from you.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-white font-semibold hover:bg-emerald-700 transition-colors focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
          >
            Contact us →
          </Link>
        </div>
      </article>
    </>
  );
}
