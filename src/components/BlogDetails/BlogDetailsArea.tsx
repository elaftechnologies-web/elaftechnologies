"use client";

import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import blog_data from "@/data/blog-data";
import BlogSidebar from "../Blog/BlogSidebar";

export default function BlogDetailsArea() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug");
  const currentIndex = Math.max(
    0,
    blog_data.findIndex((item) => item.slug === slug)
  );
  const post = blog_data[currentIndex] || blog_data[0];
  const prevPost =
    blog_data[(currentIndex - 1 + blog_data.length) % blog_data.length];
  const nextPost = blog_data[(currentIndex + 1) % blog_data.length];

  return (
    <div className="blog-section">
      {/* Divider */}
      <div className="divider"></div>

      <div className="container">
        <div className="row g-4 g-xxl-5">
          <div className="col-12 col-md-7 col-lg-8">
            <div className="pe-lg-3">
              {/* Single Blog Content */}
              <div className="single-blog-content">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={1200}
                  height={675}
                  priority
                  style={{ width: "100%", maxHeight: "460px", objectFit: "cover" }}
                />

                <div className="blog-meta flex-wrap d-flex align-items-center gap-3 gap-lg-4">
                  <Link
                    href={`/blog?category=${encodeURIComponent(post.category)}` as any}
                  >
                    <i className="ti ti-bookmark"></i> {post.category}
                  </Link>
                  <span className="d-flex align-items-center gap-2 text-muted">
                    <i className="ti ti-calendar text-primary"></i> {post.date}
                  </span>
                  <span className="d-flex align-items-center gap-2 text-muted">
                    <i className="ti ti-clock text-primary"></i> {post.readTime}
                  </span>
                  <span className="d-flex align-items-center gap-2 text-muted">
                    <i className="ti ti-user text-primary"></i> {post.author}
                  </span>
                </div>

                <h1 className="post-title">{post.title}</h1>

                <p className="lead" style={{ fontWeight: 500, color: "#071A40" }}>
                  {post.excerpt}
                </p>

                {post.sections[0] && (
                  <>
                    <h3>{post.sections[0].heading}</h3>
                    {post.sections[0].paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                    {post.sections[0].bullets && (
                      <ul className="list-unstyled d-flex flex-column gap-2 my-1">
                        {post.sections[0].bullets.map((bullet, idx) => (
                          <li key={idx} className="d-flex align-items-start gap-2">
                            <i className="ti ti-circle-check-filled text-primary mt-1"></i>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                )}

                <div className="row g-4">
                  <div className="col-12 col-sm-6">
                    <Image
                      src={post.galleryImages[0]}
                      alt={`${post.title} architecture visual`}
                      width={900}
                      height={600}
                      style={{ width: "100%", height: "260px", objectFit: "cover" }}
                    />
                  </div>
                  <div className="col-12 col-sm-6">
                    <Image
                      src={post.galleryImages[1]}
                      alt={`${post.title} implementation highlight`}
                      width={900}
                      height={600}
                      style={{ width: "100%", height: "260px", objectFit: "cover" }}
                    />
                  </div>
                </div>

                {/* Quote Card */}
                <div className="quote-card">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="62"
                    height="62"
                    viewBox="0 0 62 62"
                    fill="none"
                  >
                    <path
                      d="M14.5312 9.41211C6.51702 9.41211 0 15.9309 0 23.9434C0 31.2586 5.43154 37.3287 12.4771 38.3292C11.9131 42.4267 10.3486 46.3256 7.90415 49.7065C7.42874 50.3664 7.44654 51.2604 7.9538 51.8989C8.4515 52.5273 9.31635 52.7655 10.0754 52.4453C21.6088 47.6312 29.0625 36.4418 29.0625 23.9434C29.0625 15.9309 22.5455 9.41211 14.5312 9.41211ZM47.4688 9.41211C39.4545 9.41211 32.9375 15.9309 32.9375 23.9434C32.9375 31.2586 38.369 37.3287 45.4146 38.3292C44.8506 42.4267 43.2861 46.3256 40.8417 49.7065C40.3662 50.3664 40.384 51.2604 40.8913 51.8989C41.389 52.5273 42.2538 52.7655 43.0129 52.4453C54.5463 47.6312 62 36.4418 62 23.9434C62 15.9309 55.483 9.41211 47.4688 9.41211Z"
                      fill="#026CB6"
                    />
                  </svg>
                  <p>{post.quote}</p>
                </div>

                {post.sections.slice(1).map((section, idx) => (
                  <div key={idx} className="d-flex flex-column gap-3">
                    <h3>{section.heading}</h3>
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                    {section.bullets && (
                      <ul className="list-unstyled d-flex flex-column gap-2 my-1">
                        {section.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="d-flex align-items-start gap-2">
                            <i className="ti ti-circle-check-filled text-primary mt-1"></i>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                {/* Author Card */}
                <div className="p-4 rounded-4 bg-secondary d-flex flex-wrap align-items-center justify-content-between gap-3">
                  <div>
                    <p className="mb-1 text-uppercase fw-semibold" style={{ fontSize: "12px", color: "#026CB6", letterSpacing: "0.08em" }}>
                      Written By
                    </p>
                    <h5 className="mb-1">{post.author}</h5>
                    <p className="mb-0" style={{ fontSize: "15px" }}>
                      {post.authorRole} · Elaf Technologies
                    </p>
                  </div>
                  <Link href="/contact" className="btn btn-primary">
                    <span>
                      Discuss This Topic <i className="ti ti-arrow-up-right"></i>
                    </span>
                    <span>
                      Discuss This Topic <i className="ti ti-arrow-up-right"></i>
                    </span>
                  </Link>
                </div>
              </div>

              <div className="divider-sm"></div>

              {/* Tag & Share */}
              <div className="tag-share-wrap">
                <ul className="list-unstyled tag-list">
                  <li>Tags:</li>
                  {post.tags.map((tag) => (
                    <li key={tag}>
                      <Link href={`/blog?tag=${encodeURIComponent(tag)}` as any}>
                        {tag}
                      </Link>
                    </li>
                  ))}
                </ul>

                <ul className="list-unstyled share-list">
                  <li>More:</li>
                  <li>
                    <Link href="/blog" title="All Blog Articles">
                      <i className="ti ti-article"></i>
                    </Link>
                  </li>
                  <li>
                    <Link href="/software-hub" title="Software Hub">
                      <i className="ti ti-apps"></i>
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="divider-sm"></div>

              {/* Article Navigation */}
              <div className="project-nav mt-0">
                <Link
                  href={`/blog-details?slug=${prevPost.slug}` as any}
                  className="prev-nav"
                >
                  <div className="icon">
                    <i className="ti ti-chevron-left"></i>
                  </div>
                  <div>
                    <p className="mb-1">Previous Article</p>
                    <h5 className="mb-0">{prevPost.title}</h5>
                  </div>
                </Link>

                <Link
                  href={`/blog-details?slug=${nextPost.slug}` as any}
                  className="next-nav"
                >
                  <div>
                    <p className="mb-1">Next Article</p>
                    <h5 className="mb-0">{nextPost.title}</h5>
                  </div>
                  <div className="icon">
                    <i className="ti ti-chevron-right"></i>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-5 col-lg-4">
            <BlogSidebar activeCategory={post.category} />
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider"></div>
    </div>
  );
}
