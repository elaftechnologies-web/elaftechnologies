import { Suspense } from "react";
import Breadcrumb from "@/common/Breadcrumb";
import HeaderFive from "@/layouts/headers/HeaderFive";
import Wrapper from "@/layouts/Wrapper";
import CtaHomeFive from "../homes/home-5/CtaHomeFive";
import FooterFive from "@/layouts/footers/FooterFive";
import ProjectsArea from "./ProjectsArea";

export default function Projects() {
  return (
    <Wrapper>
      <HeaderFive />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Breadcrumb title="Software Hub" pageLink="Software Hub" />
          <Suspense fallback={<div className="container py-5 text-center">Loading Software Hub...</div>}>
            <ProjectsArea />
          </Suspense>
          <CtaHomeFive />
          <FooterFive />
        </div>
      </div>
    </Wrapper>
  );
}
