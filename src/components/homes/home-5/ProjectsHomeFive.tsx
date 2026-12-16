"use client";
import Link from "next/link";
import React, { useState } from "react";
import Image from "next/image";
import project_data, { ProjectItem } from "@/data/projects-data";
import BookDemoModal from "@/components/Projects/BookDemoModal";

const categories = ["All", ...new Set(project_data.map((item) => item.category))];

export default function ProjectsHomeFive() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [items, setItems] = useState(project_data);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filterItems = (cateItem: string) => {
    setActiveCategory(cateItem);
    if (cateItem === "All") {
      setItems(project_data);
    } else {
      const findItems = project_data.filter((findItem) => findItem.category === cateItem);
      setItems(findItems);
    }
  };

  return (
    <section className="project-section startix-container">
      {/* Divider */}
      <div className="divider"></div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-9 col-lg-8 col-xl-7 col-xxl-6">
            <div className="section-heading text-center">
              <span className="subtitle">Software Hub</span>
              <h2 className="mb-0">Recent Software Solutions We&apos;ve Shipped</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider-sm"></div>

      {/* Filter Nav */}
      <div className="container">
        <div className="text-center">
          <div className="startix-filter-nav fadeInUp" data-delay="0.5">
            {categories.map((cate, i) => (
              <React.Fragment key={i}>
                <button
                  type="button"
                  onClick={() => filterItems(cate)}
                  className={`${cate === activeCategory ? "active" : ""}`}
                >
                  {cate}
                </button>{" "}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider-sm"></div>

      <div className="container">
        <div className="row g-4 startix-filter">
          {items.map((item, i) => (
            <div key={item.id} className="col-12 col-sm-6 col-lg-4 filter-item">
              <div className="project-card-three fadeInUp" data-delay={0.4 + i * 0.1}>
                <Link href={`/project-details?slug=${item.slug}` as any}>
                  <Image
                    className="w-100 h-auto"
                    src={item.image}
                    alt={item.title}
                    width={1024}
                    height={1024}
                    priority
                  />
                </Link>
                <div className="project-info">
                  <p className="mb-2" style={{ color: "#FBB911", fontWeight: 600 }}>
                    {item.categories}
                  </p>
                  <Link href={`/project-details?slug=${item.slug}` as any}>
                    <h4 className="mb-3">{item.title}</h4>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(item)}
                    className="btn btn-light"
                    style={{ height: "42px", padding: "8px 20px", fontSize: "14px" }}
                  >
                    <span>
                      Book a Demo <i className="ti ti-arrow-up-right"></i>
                    </span>
                    <span>
                      Book a Demo <i className="ti ti-arrow-up-right"></i>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <Link href="/software-hub" className="btn btn-primary">
            <span>
              Explore Software Hub <i className="ti ti-arrow-up-right"></i>
            </span>
            <span>
              Explore Software Hub <i className="ti ti-arrow-up-right"></i>
            </span>
          </Link>
        </div>
      </div>

      {/* Divider */}
      <div className="divider"></div>

      <BookDemoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
