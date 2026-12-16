import AboutArea from "./AboutArea";
import AboutStory from "./AboutStory";
import AboutTeam from "./AboutTeam";
import TechStackSection from "./TechStackSection";
import Wrapper from "@/layouts/Wrapper";
import Breadcrumb from "@/common/Breadcrumb";
import CtaHomeFive from "../homes/home-5/CtaHomeFive";
import FooterFive from "@/layouts/footers/FooterFive";
import HeaderFive from "@/layouts/headers/HeaderFive";
import TestimoniaHomeFive from "../homes/home-5/TestimoniaHomeFive";

export default function Aboutus() {
  return (
    <Wrapper>
      <HeaderFive />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Breadcrumb title="About Us" pageLink="About Us" />
          <AboutArea />
          <TechStackSection />
          <AboutStory />
          <AboutTeam />
          <TestimoniaHomeFive />
          <CtaHomeFive />
          <FooterFive />
        </div>
      </div>
    </Wrapper>
  );
}
