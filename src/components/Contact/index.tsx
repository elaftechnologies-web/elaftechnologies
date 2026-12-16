import Breadcrumb from "@/common/Breadcrumb";
import HeaderFive from "@/layouts/headers/HeaderFive";
import Wrapper from "@/layouts/Wrapper";
import CtaHomeFive from "../homes/home-5/CtaHomeFive";
import FooterFive from "@/layouts/footers/FooterFive";
import ContactArea from "./ContactArea";

export default function Contact() {
  return (
    <Wrapper>
      <HeaderFive />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Breadcrumb title="Contact Us" pageLink="Contact" />
          <ContactArea />
          <CtaHomeFive />
          <FooterFive />
        </div>
      </div>
    </Wrapper>
  );
}
