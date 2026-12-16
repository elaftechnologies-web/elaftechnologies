import { Suspense } from "react";
import Breadcrumb from "@/common/Breadcrumb";
import HeaderFive from "@/layouts/headers/HeaderFive";
import Wrapper from "@/layouts/Wrapper";
import CtaHomeFive from "../homes/home-5/CtaHomeFive";
import FooterFive from "@/layouts/footers/FooterFive";
import ProjectDetailsArea from "./ProjectDetailsArea";

export default function ProjectDetails() {
  return (
    <Wrapper>
      <HeaderFive />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Breadcrumb title="Project Case Study" pageLink="Project Details" />
          <Suspense fallback={<div className="container py-5 text-center">Loading case study...</div>}>
            <ProjectDetailsArea />
          </Suspense>
          <CtaHomeFive />
          <FooterFive />
        </div>
      </div>
    </Wrapper>
  );
}
