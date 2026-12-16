"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import project_data, { ProjectItem } from "@/data/projects-data";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import Image from "next/image";
import BookDemoModal from "./BookDemoModal";

const categories = ["All", ...new Set(project_data.map((item) => item.category))];

export default function ProjectsArea() {
  const [isClient, setIsClient] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const searchParams = useSearchParams();
  const searchQuery = (searchParams.get("q") || "").trim().toLowerCase();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredProjects = useMemo(() => {
    return project_data.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesSearch =
        !searchQuery ||
        item.title.toLowerCase().includes(searchQuery) ||
        item.categories.toLowerCase().includes(searchQuery) ||
        item.summary.toLowerCase().includes(searchQuery) ||
        item.techStack.some((tech) => tech.toLowerCase().includes(searchQuery));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  if (!isClient) return null;

  return (
    <div className="project-section project-masonary">
      <div className="divider"></div>

      {/* Section Intro & Filter */}
      <div className="container">
        <div className="row justify-content-center mb-4">
          <div className="col-12 col-lg-8 text-center">
            <div className="section-heading">
              <span className="subtitle">Software Hub</span>
              <h2 className="mb-3">Software Built for Production Teams</h2>
              <p className="mb-0">
                Explore custom web applications, SaaS platforms, and
                enterprise tools engineered by Elaf Technologies.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mb-5">
          <div className="startix-filter-nav">
            {categories.map((cate) => (
              <button
                key={cate}
                type="button"
                onClick={() => setActiveCategory(cate)}
                className={cate === activeCategory ? "active" : ""}
              >
                {cate}
              </button>
            ))}
          </div>

          {searchQuery && (
            <div className="mt-3">
              <span className="me-2 text-dark">
                Showing results for <strong>“{searchParams.get("q")}”</strong>
              </span>
              <Link href="/software-hub" className="text-primary text-decoration-underline">
                Clear search
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="container">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-5">
            <h4>No matching software found</h4>
            <p className="mb-4">
              Try a different keyword or reset the category filter to browse all
              Elaf Technologies work.
            </p>
            <Link
              href="/software-hub"
              onClick={() => setActiveCategory("All")}
              className="btn btn-primary"
            >
              <span>
                Show All Software <i className="ti ti-arrow-up-right"></i>
              </span>
              <span>
                Show All Software <i className="ti ti-arrow-up-right"></i>
              </span>
            </Link>
          </div>
        ) : (
          <ResponsiveMasonry
            className="startix-filter"
            columnsCountBreakPoints={{ 0: 1, 750: 2, 992: 2 }}
          >
            <Masonry gutter="40px">
              {filteredProjects.map((item, i) => (
                <div key={item.id} className="filter-item translateY10">
                  <div className="project-card">
                    <Link
                      href={`/project-details?slug=${item.slug}` as any}
                      className="d-block"
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={1024}
                        height={1024}
                        priority
                        className="w-100 h-auto"
                        style={{
                          marginTop: i < 2 ? "0px" : "30px",
                        }}
                      />
                    </Link>
                    <div className="project-info">
                      <p className="mb-2" style={{ color: "#026CB6", fontWeight: 600 }}>
                        {item.categories} · {item.year}
                      </p>
                      <Link href={`/project-details?slug=${item.slug}` as any}>
                        <h2 className="mb-2">{item.title}</h2>
                      </Link>
                      <p className="mb-3" style={{ fontSize: "15px", opacity: 0.85 }}>
                        {item.summary}
                      </p>
                      <div className="d-flex flex-wrap align-items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(item)}
                          className="btn btn-primary"
                          style={{ height: "46px", padding: "10px 22px" }}
                        >
                          <span>
                            Book a Demo <i className="ti ti-arrow-up-right"></i>
                          </span>
                          <span>
                            Book a Demo <i className="ti ti-arrow-up-right"></i>
                          </span>
                        </button>
                        <Link
                          href={`/project-details?slug=${item.slug}` as any}
                          className="btn btn-outline-dark"
                          style={{ height: "46px", padding: "10px 22px" }}
                        >
                          <span>Case Study</span>
                          <span>Case Study</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Masonry>
          </ResponsiveMasonry>
        )}
      </div>

      <div className="divider-sm"></div>

      <div className="text-center">
        <Link href="/contact" className="btn btn-primary">
          <span>
            Discuss Your Project <i className="ti ti-arrow-up-right"></i>
          </span>
          <span>
            Discuss Your Project <i className="ti ti-arrow-up-right"></i>
          </span>
        </Link>
      </div>

      <div className="divider"></div>

      <BookDemoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
