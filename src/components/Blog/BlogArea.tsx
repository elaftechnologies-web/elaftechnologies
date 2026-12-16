"use client";

import { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import blog_data from "@/data/blog-data";
import BlogSidebar from "./BlogSidebar";

export default function BlogArea() {
  const searchParams = useSearchParams();
  const activeCategory = (searchParams.get("category") || "").trim();
  const activeTag = (searchParams.get("tag") || "").trim();
  const searchQuery = (searchParams.get("q") || "").trim().toLowerCase();

  const filteredPosts = useMemo(() => {
    return blog_data.filter((post) => {
      const matchesCategory =
        !activeCategory || post.category === activeCategory;
      const matchesTag =
        !activeTag ||
        post.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase());
      const matchesSearch =
        !searchQuery ||
        post.title.toLowerCase().includes(searchQuery) ||
        post.excerpt.toLowerCase().includes(searchQuery) ||
        post.category.toLowerCase().includes(searchQuery) ||
        post.author.toLowerCase().includes(searchQuery) ||
        post.tags.some((t) => t.toLowerCase().includes(searchQuery));
      return matchesCategory && matchesTag && matchesSearch;
    });
  }, [activeCategory, activeTag, searchQuery]);

  const hasActiveFilter = Boolean(activeCategory || activeTag || searchQuery);

  return (
    <div className="blog-section">
      {/* Divider */}
      <div className="divider"></div>

      <div className="container">
        {/* Section Intro */}
        <div className="row justify-content-center mb-5">
          <div className="col-12 col-lg-8 text-center">
            <div className="section-heading">
              <span className="subtitle">Engineering Insights</span>
              <h2 className="mb-3">
                Perspectives on Software Architecture &amp; Product Delivery
              </h2>
              <p className="mb-0">
                Deep dives from the Elaf Technologies team on production web
                systems, offline-first mobile apps, AI automation, and scalable
                B2B software.
              </p>
            </div>
          </div>
        </div>

        {hasActiveFilter && (
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 p-3 rounded-3 bg-secondary">
            <div className="text-dark">
              Showing <strong>{filteredPosts.length}</strong>{" "}
              {filteredPosts.length === 1 ? "article" : "articles"}
              {activeCategory && (
                <>
                  {" "}
                  in <strong>{activeCategory}</strong>
                </>
              )}
              {activeTag && (
                <>
                  {" "}
                  tagged <strong>#{activeTag}</strong>
                </>
              )}
              {searchQuery && (
                <>
                  {" "}
                  matching <strong>“{searchParams.get("q")}”</strong>
                </>
              )}
            </div>
            <Link href="/blog" className="text-primary fw-semibold text-decoration-underline">
              Reset filters
            </Link>
          </div>
        )}

        <div className="row g-5 g-md-4 g-xl-5">
          <div className="col-12 col-md-7 col-lg-8">
            <div className="d-flex flex-column gap-4 pe-lg-3">
              {filteredPosts.length === 0 ? (
                <div className="text-center py-5 border rounded-4 p-4">
                  <h4 className="mb-3">No matching articles found</h4>
                  <p className="mb-4">
                    Try another keyword or clear the active filters to read all
                    Elaf Technologies engineering posts.
                  </p>
                  <Link href="/blog" className="btn btn-primary">
                    <span>
                      View All Articles <i className="ti ti-arrow-up-right"></i>
                    </span>
                    <span>
                      View All Articles <i className="ti ti-arrow-up-right"></i>
                    </span>
                  </Link>
                </div>
              ) : (
                filteredPosts.map((post, idx) => (
                  <article
                    key={post.id}
                    className="blog-card style-two fadeInUp"
                    data-delay={0.3 + idx * 0.1}
                  >
                    <div className="blog-img">
                      <Link href={`/blog-details?slug=${post.slug}` as any}>
                        <Image
                          src={post.image}
                          alt={post.title}
                          width={1200}
                          height={675}
                          priority={idx < 2}
                          style={{
                            width: "100%",
                            height: "360px",
                            objectFit: "cover",
                          }}
                        />
                      </Link>
                    </div>
                    <div className="blog-body">
                      <div className="blog-meta flex-wrap mb-3">
                        <Link
                          href={`/blog?category=${encodeURIComponent(post.category)}` as any}
                          className="post-category fw-semibold"
                          style={{ color: "#026CB6" }}
                        >
                          {post.category}
                        </Link>
                        <span className="dot"></span>
                        <span className="post-date">{post.date}</span>
                        <span className="dot"></span>
                        <span className="post-date">{post.readTime}</span>
                        <span className="dot"></span>
                        <span className="post-date">By {post.author}</span>
                      </div>
                      <Link
                        href={`/blog-details?slug=${post.slug}` as any}
                        className="post-title h4 mb-3"
                      >
                        {post.title}
                      </Link>
                      <p className="mb-4">{post.excerpt}</p>
                      <Link
                        href={`/blog-details?slug=${post.slug}` as any}
                        className="btn btn-link"
                      >
                        <span>
                          Read Article <i className="ti ti-arrow-up-right"></i>
                        </span>
                        <span>
                          Read Article <i className="ti ti-arrow-up-right"></i>
                        </span>
                      </Link>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>

          <div className="col-12 col-md-5 col-lg-4">
            <BlogSidebar
              activeCategory={activeCategory}
              activeTag={activeTag}
              initialQuery={searchParams.get("q") || ""}
            />
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider"></div>
    </div>
  );
}
