"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { usePathname } from "next/navigation";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./banner.scss";
import Particle from "./particle";
import BannerItem from "./banner-item";
import { useTranslations } from "next-intl";
import { toRotate } from "@/helpers/mixins";
import SocialMenu from "@/components/common/footer/social-media";

const Banner = () => {
  const t = useTranslations("home");
  const pathname = usePathname();
  const rotation = toRotate(t, pathname);

  return (
    <div className="banner-container">
      {/* Particle.js Efekti */}
      <div className="particle-container">
        <Particle />
      </div>

      {/* Sosyal Medya İkonları */}
      <div className="social-icons-vertical">
        <SocialMenu />
      </div>

      {/* Swiper Slider */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop={true}
        className="game-slider"
      >
        {rotation.map((item, index) => (
          <SwiperSlide key={index}>
            <BannerItem
              title={item.title}
              image={item.image}
              desc={item.description}
              button={item.button}
              link={item.link} 
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;
