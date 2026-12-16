import Link from "next/link";
import Image from "next/image";
import blog_data from "@/data/blog-data";

export default function BlogGridArea() {
  return (
    <div className="blog-section bg-white">
      {/* Divider */}
      <div className="divider"></div>

      <div className="container">
        <div className="row g-4">
          {blog_data.map((post, idx) => (
            <div key={post.id} className="col-12 col-md-6 col-lg-4 translateY10">
              <div className="blog-card fadeInUp" data-delay={0.4 + idx * 0.1}>
                <div className="blog-img">
                  <Link href={`/blog-details?slug=${post.slug}` as any}>
                    <Image
                      className="w-100"
                      src={post.image}
                      alt={post.title}
                      width={960}
                      height={540}
                      style={{ height: "240px", objectFit: "cover" }}
                    />
                  </Link>
                </div>
                <div className="blog-body">
                  <div className="blog-meta mb-2">
                    <Link
                      href={`/blog?category=${encodeURIComponent(post.category)}` as any}
                      className="post-category"
                    >
                      {post.category}
                    </Link>
                    <span className="dot"></span>
                    <span className="post-date">{post.date}</span>
                  </div>
                  <Link
                    href={`/blog-details?slug=${post.slug}` as any}
                    className="post-title h4 mb-4"
                  >
                    {post.title}
                  </Link>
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
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="divider"></div>
    </div>
  );
}
