import { describe, it, expect } from "vitest";
import { BLOG_POSTS, getBlogPost } from "@/lib/blog-posts";
import { tr } from "@/lib/translations";

describe("BLOG_POSTS", () => {
  it("should have at least one post", () => {
    expect(BLOG_POSTS.length).toBeGreaterThanOrEqual(1);
  });

  it("every post should have required fields", () => {
    for (const post of BLOG_POSTS) {
      expect(post.slug).toBeTruthy();
      expect(post.title).toBeTruthy();
      expect(post.description).toBeTruthy();
      expect(post.date).toBeTruthy();
      expect(post.category).toBeTruthy();
      expect(post.readTime).toBeTruthy();
    }
  });

  it("should include the hello-world post", () => {
    const post = getBlogPost("hello-world");
    expect(post).toBeDefined();
    expect(post?.title).toBe("Hello World");
  });

  it("slugs should be unique", () => {
    const slugs = BLOG_POSTS.map((p) => p.slug);
    const unique = new Set(slugs);
    expect(unique.size).toBe(slugs.length);
  });
});

describe("tr() translations", () => {
  it("should return English translation", () => {
    expect(tr("en", "nav.blog")).toBe("Blog");
    expect(tr("en", "nav.contact")).toBe("Contact");
    expect(tr("en", "footer.rights")).toBe("All rights reserved.");
  });

  it("should return Spanish translation", () => {
    expect(tr("es", "nav.blog")).toBe("Blog");
    expect(tr("es", "nav.contact")).toBe("Contacto");
  });

  it("should fall back to English for unknown locale", () => {
    expect(tr("xx", "nav.blog")).toBe("Blog");
  });
});
