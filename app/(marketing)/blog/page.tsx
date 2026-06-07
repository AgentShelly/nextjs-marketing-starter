import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { BLOG_POSTS } from "@/lib/blog-posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles, guides, and updates from our team.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <div className="bg-limestone-100 border-b border-line py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <Breadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "Blog", href: "/blog" },
            ]}
          />
          <h1 className="font-display text-4xl text-ink-900 font-semibold mt-4">
            Blog
          </h1>
          <p className="text-ink-600 mt-2">
            Articles, guides, and updates from our team.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group rounded-2xl overflow-hidden border border-line hover:shadow-xl transition-shadow focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <div className="relative aspect-video bg-limestone-100 overflow-hidden">
                {post.heroImage ? (
                  <Image
                    src={post.heroImage}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-ink-300 text-sm">{post.category}</span>
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-2 py-1 rounded-full bg-emerald-50 text-emerald-500 text-xs font-semibold">
                    {post.category}
                  </span>
                  <span className="text-ink-300 text-xs">{post.readTime}</span>
                </div>
                <h2 className="font-display text-xl text-ink-900 font-semibold mb-2 group-hover:text-emerald-500 transition-colors">
                  {post.title}
                </h2>
                <p className="text-ink-600 text-sm line-clamp-3">
                  {post.description}
                </p>
                <p className="text-ink-300 text-xs mt-4">
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
