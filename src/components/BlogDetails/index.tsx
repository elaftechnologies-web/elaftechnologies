import { Suspense } from "react";
import Breadcrumb from "@/common/Breadcrumb";
import HeaderFive from "@/layouts/headers/HeaderFive";
import Wrapper from "@/layouts/Wrapper";
import CtaHomeFive from "../homes/home-5/CtaHomeFive";
import FooterFive from "@/layouts/footers/FooterFive";
import BlogDetailsArea from "./BlogDetailsArea";

export default function BlogDetails() {
  return (
    <Wrapper>
      <HeaderFive />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Breadcrumb title="Article Details" pageLink="Blog" />
          <Suspense
            fallback={
              <div className="container py-5 text-center">
                Loading article...
              </div>
            }
          >
            <BlogDetailsArea />
          </Suspense>
          <CtaHomeFive />
          <FooterFive />
        </div>
      </div>
    </Wrapper>
  );
}
