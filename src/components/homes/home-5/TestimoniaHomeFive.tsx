"use client";

import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import { testimonialsData } from "@/data/company-data";

// Swiper styles
import "swiper/css";

export default function TestimoniaHomeFive() {
  return (
    <section className="testimonial-section bg-secondary">
      <div className="divider"></div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-9 col-lg-8 col-xl-7 col-xxl-6">
            <div className="section-heading text-center">
              <span className="subtitle">Client Feedback</span>
              <h2 className="mb-0">What Our Clients Say</h2>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider-sm"></div>

        {/* Testimonial Slider */}
        <div className="container">
          <div className="row align-items-center g-5 justify-content-center">
            {/* Testimonial Side Images */}
            <div className="col-12 col-sm d-none d-lg-block">
              <div className="testimonial-side-imgs">
                <Image src="/assets/img/elaf/client-1.svg" alt="Client partner" width={60} height={60} priority />
                <Image src="/assets/img/elaf/client-2.svg" alt="Client partner" width={60} height={60} priority />
                <Image src="/assets/img/elaf/client-3.svg" alt="Client partner" width={60} height={60} priority />
                <Image src="/assets/img/elaf/client-4.svg" alt="Client partner" width={60} height={60} priority />
              </div>
            </div>

            {/* Testimonial Slider */}
            <div className="col-12 col-sm-10 col-lg-7">
              <Swiper
                loop={true}
                spaceBetween={30}
                slidesPerView={1}
                autoplay={{
                  delay: 4500,
                  disableOnInteraction: false,
                }}
                pagination={{
                  el: ".testimonial-pagination",
                  clickable: true,
                }}
                modules={[Autoplay, Pagination]}
                className="swiper testimonial-swiper"
                id="testimonialSwiper"
              >
                {testimonialsData.map((item) => (
                  <SwiperSlide key={item.id} className="swiper-slide">
                    <div className="testimonial-card">
                      <div className="testimonial-image">
                        <Image
                          src={item.avatar}
                          alt={item.name}
                          width={100}
                          height={100}
                          priority
                        />
                      </div>
                      <div className="testimonial-info">
                        <p className="testimonial-text">“{item.quote}”</p>
                        <h5 className="mb-1">{item.name}</h5>
                        <p className="mb-0">
                          {item.role} · {item.company}
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Testimonial Side Images */}
            <div className="col-12 col-sm d-none d-lg-block">
              <div className="testimonial-side-imgs">
                <Image src="/assets/img/elaf/client-2.svg" alt="Client partner" width={60} height={60} priority />
                <Image src="/assets/img/elaf/client-4.svg" alt="Client partner" width={60} height={60} priority />
                <Image src="/assets/img/elaf/client-1.svg" alt="Client partner" width={60} height={60} priority />
                <Image src="/assets/img/elaf/client-3.svg" alt="Client partner" width={60} height={60} priority />
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider-sm"></div>

        {/* Testimonial Pagination */}
        <div className="testimonial-pagination"></div>
      </div>

      <div className="divider"></div>
    </section>
  );
}
