import { Suspense } from "react";
import Breadcrumb from "@/common/Breadcrumb";
import HeaderFive from "@/layouts/headers/HeaderFive";
import Wrapper from "@/layouts/Wrapper";
import CtaHomeFive from "../homes/home-5/CtaHomeFive";
import FooterFive from "@/layouts/footers/FooterFive";
import BlogArea from "./BlogArea";

export default function Blog() {
  return (
    <Wrapper>
      <HeaderFive />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Breadcrumb title="Engineering Blog" pageLink="Blog" />
          <Suspense
            fallback={
              <div className="container py-5 text-center">
                Loading blog articles...
              </div>
            }
          >
            <BlogArea />
          </Suspense>
          <CtaHomeFive />
          <FooterFive />
        </div>
      </div>
    </Wrapper>
  );
}
