"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import blog_data from "@/data/blog-data";

interface BlogSidebarProps {
  activeCategory?: string;
  activeTag?: string;
  initialQuery?: string;
}

const categoryCounts = Array.from(
  blog_data.reduce((map, post) => {
    map.set(post.category, (map.get(post.category) || 0) + 1);
    return map;
  }, new Map<string, number>())
);

const allTags = Array.from(new Set(blog_data.flatMap((post) => post.tags)));

export default function BlogSidebar({
  activeCategory = "",
  activeTag = "",
  initialQuery = "",
}: BlogSidebarProps) {
  const [searchInput, setSearchInput] = useState(initialQuery);
  const router = useRouter();

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    if (trimmed) {
      router.push(`/blog?q=${encodeURIComponent(trimmed)}` as any);
    } else {
      router.push("/blog");
    }
  };

  return (
    <div className="d-flex flex-column gap-5">
      {/* Search Widget */}
      <div className="widget-card">
        <h4 className="h4 widget-title">Search Articles</h4>

        <form onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Search engineering topics..."
            className="form-control"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button type="submit" aria-label="Search blog articles">
            <i className="ti ti-search"></i>
          </button>
        </form>
      </div>

      {/* Categories Widget */}
      <div className="widget-card">
        <h4 className="h4 widget-title">Categories</h4>

        <ul className="blog-list style-two">
          <li>
            <Link
              href="/blog"
              style={
                !activeCategory && !activeTag
                  ? { backgroundColor: "var(--Primary)", color: "var(--White)" }
                  : undefined
              }
            >
              All Articles
              <span>({String(blog_data.length).padStart(2, "0")})</span>
            </Link>
          </li>
          {categoryCounts.map(([category, count]) => (
            <li key={category}>
              <Link
                href={`/blog?category=${encodeURIComponent(category)}` as any}
                style={
                  activeCategory === category
                    ? { backgroundColor: "var(--Primary)", color: "var(--White)" }
                    : undefined
                }
              >
                {category}
                <span>({String(count).padStart(2, "0")})</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Recent Posts Widget */}
      <div className="widget-card">
        <h4 className="h4 widget-title">Recent Posts</h4>

        <div className="d-flex flex-column gap-4">
          {blog_data.slice(0, 4).map((post) => (
            <div key={post.id} className="widget-blog">
              <div className="blog-thumbnail">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={240}
                  height={160}
                  style={{ width: "100%", height: "72px", objectFit: "cover" }}
                />
              </div>
              <div className="blog-content">
                <Link
                  href={`/blog-details?slug=${post.slug}` as any}
                  className="post-title mb-2"
                >
                  {post.title}
                </Link>
                <span className="post-date">{post.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tags Widget */}
      <div className="widget-card">
        <h4 className="h4 widget-title">Topics &amp; Tags</h4>

        <ul className="tag-list list-unstyled">
          {allTags.map((tag) => (
            <li key={tag}>
              <Link
                href={`/blog?tag=${encodeURIComponent(tag)}` as any}
                style={
                  activeTag === tag
                    ? {
                        backgroundColor: "var(--Primary)",
                        borderColor: "var(--Primary)",
                        color: "var(--White)",
                      }
                    : undefined
                }
              >
                {tag}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

