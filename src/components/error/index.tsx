import Breadcrumb from "@/common/Breadcrumb";
import HeaderFive from "@/layouts/headers/HeaderFive";
import Wrapper from "@/layouts/Wrapper";
import Link from "next/link";
import CtaHomeFive from "../homes/home-5/CtaHomeFive";
import FooterFive from "@/layouts/footers/FooterFive";
import Image from "next/image";

export default function NotFound() {
  return (
    <Wrapper>
      <HeaderFive />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Breadcrumb title="Page Not Found" pageLink="404" />
          <div className="error-section">
            <div className="divider"></div>
            <div className="container">
              <div className="row justify-content-center">
                <div className="col-12 col-sm-10 col-md-8 col-lg-6">
                  <div className="error-content text-center">
                    <Image
                      className="mb-5 w-auto h-auto"
                      src="/assets/img/core-img/404.png"
                      alt="404 Page Not Found"
                      width={1920}
                      height={1080}
                      priority
                    />
                    <Link href="/" className="btn btn-primary fadeInUp" data-delay="0.5">
                      <span>
                        Back To Home <i className="ti ti-arrow-up-right"></i>
                      </span>
                      <span>
                        Back To Home <i className="ti ti-arrow-up-right"></i>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="divider"></div>
          </div>
          <CtaHomeFive />
          <FooterFive />
        </div>
      </div>
    </Wrapper>
  );
}
