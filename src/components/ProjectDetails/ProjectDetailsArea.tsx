"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import project_data, { ProjectItem } from "@/data/projects-data";
import BookDemoModal from "@/components/Projects/BookDemoModal";

export default function ProjectDetailsArea() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug");
  const currentIndex = Math.max(
    0,
    project_data.findIndex((item) => item.slug === slug)
  );
  const project = project_data[currentIndex] || project_data[0];
  const prevProject =
    project_data[(currentIndex - 1 + project_data.length) % project_data.length];
  const nextProject = project_data[(currentIndex + 1) % project_data.length];

  return (
    <div className="project-details-section">
      {/* Divider */}
      <div className="divider"></div>

      {/* Project Image */}
      <div className="custom-container imgZoomInOut mb-5">
        <Image
          className="project-details-img"
          src={project.image}
          alt={project.title}
          width={1024}
          height={1024}
          style={{
            maxHeight: "640px",
            objectFit: "contain",
            backgroundColor: "#F4F6FA",
          }}
          priority
        />
      </div>

      {/* Project Content */}
      <div className="container">
        <div className="row g-5">
          <div className="col-12 col-md-7 col-lg-8">
            <div className="project-details-content">
              <h2>{project.title}</h2>
              <p>{project.overview}</p>

              <div className="row g-4">
                <div className="col-12 col-sm-6">
                  <Image
                    src={project.galleryImages[0]}
                    alt={`${project.title} screen view`}
                    width={900}
                    height={650}
                    priority
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <Image
                    src={project.galleryImages[1]}
                    alt={`${project.title} workflow architecture`}
                    width={900}
                    height={650}
                    priority
                  />
                </div>
              </div>

              <h2>Key Deliverables</h2>
              <ul className="list-unstyled">
                {project.deliverables.map((item, idx) => (
                  <li key={idx}>
                    <i className="ti ti-circle-check-filled text-primary"></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h2>Challenge &amp; Architecture Solution</h2>
              <p>{project.challenge}</p>
              <p>{project.solution}</p>

              <h2>Final Outcome</h2>
              <p>{project.result}</p>
            </div>
          </div>

          <div className="col-12 col-md-5 col-lg-4">
            {/* Project Widget */}
            <div className="project-widget">
              <h4 className="widget-title mb-4">Project Details</h4>

              {/* Project Meta List */}
              <ul className="project-meta-list list-unstyled">
                <li>
                  <h6 className="mb-0">Client</h6>
                  <span>:</span>
                  <p className="mb-0">{project.client}</p>
                </li>
                <li>
                  <h6 className="mb-0">Category</h6>
                  <span>:</span>
                  <p className="mb-0">{project.categories}</p>
                </li>
                <li>
                  <h6 className="mb-0">Timeline</h6>
                  <span>:</span>
                  <p className="mb-0">{project.timeline}</p>
                </li>
                <li>
                  <h6 className="mb-0">Delivered</h6>
                  <span>:</span>
                  <p className="mb-0">{project.year}</p>
                </li>
              </ul>

              <div className="mt-4">
                <h6 className="mb-3">Tech Stack</h6>
                <div className="d-flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-pill"
                      style={{
                        backgroundColor: "rgba(7, 26, 64, 0.08)",
                        color: "#071A40",
                        fontSize: "13px",
                        fontWeight: 600,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-2 d-flex flex-column gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="btn btn-primary w-100"
                >
                  <span>
                    Book a Demo <i className="ti ti-arrow-up-right"></i>
                  </span>
                  <span>
                    Book a Demo <i className="ti ti-arrow-up-right"></i>
                  </span>
                </button>
                <Link href="/contact" className="btn btn-outline-dark w-100">
                  <span>
                    Build Something Similar <i className="ti ti-arrow-up-right"></i>
                  </span>
                  <span>
                    Build Something Similar <i className="ti ti-arrow-up-right"></i>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Project Navigation */}
        <div className="project-nav">
          {/* Previous Project */}
          <Link href={`/project-details?slug=${prevProject.slug}` as any} className="prev-nav">
            <div className="icon">
              <i className="ti ti-chevron-left"></i>
            </div>
            <div>
              <p className="mb-1">Prev Project</p>
              <h5 className="mb-0">{prevProject.title}</h5>
            </div>
          </Link>

          {/* Next Project */}
          <Link href={`/project-details?slug=${nextProject.slug}` as any} className="next-nav">
            <div>
              <p className="mb-1">Next Project</p>
              <h5 className="mb-0">{nextProject.title}</h5>
            </div>
            <div className="icon">
              <i className="ti ti-chevron-right"></i>
            </div>
          </Link>
        </div>
      </div>

      {/* Divider */}
      <div className="divider"></div>

      <BookDemoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
