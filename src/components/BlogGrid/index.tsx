import Breadcrumb from "@/common/Breadcrumb";
import HeaderFive from "@/layouts/headers/HeaderFive";
import Wrapper from "@/layouts/Wrapper";
import CtaHomeFive from "../homes/home-5/CtaHomeFive";
import FooterFive from "@/layouts/footers/FooterFive";
import BlogGridArea from "./BlogGridArea";

export default function BlogGrid() {
  return (
    <Wrapper>
      <HeaderFive />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Breadcrumb title="Engineering Blog" pageLink="Blog Grid" />
          <BlogGridArea />
          <CtaHomeFive />
          <FooterFive />
        </div>
      </div>
    </Wrapper>
  );
}
