"use client";
import { useTranslations } from "use-intl";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { usePathname } from "next/navigation";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { getNewsData } from "@/helpers/mixins";
import NewsAnouncementsItem from "./news-anouncements-item";
import { SectionHeader } from "../common/section-header/section-header";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useRef } from "react";

const NewsAnouncements = () => {
  const nt = useTranslations("home");
  const t = useTranslations("news");
  const pathname = usePathname();
  const news = getNewsData(t, pathname);
  const swiperRef = useRef(null); // Changed from sliderRef to swiperRef

  return (
    <div className="news-container container">
      <SectionHeader title={nt("home-page-news-title")} />
      <div className="slider-header">
        <div className="slider-controls">
          <div className="slider-buttons">
            <button
              className="prev-button"
              onClick={() => swiperRef.current?.swiper.slidePrev()}
            >
              <IoIosArrowBack />
            </button>
            <button
              className="next-button"
              onClick={() => swiperRef.current?.swiper.slideNext()}
            >
              <IoIosArrowForward />
            </button>
          </div>
        </div>
      </div>

      <Swiper
        ref={swiperRef}
        modules={[Pagination, Navigation, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        breakpoints={{
          576: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {news.map((item, index) => (
          <SwiperSlide key={`${item.title}-${index}`}>
            <NewsAnouncementsItem
              title={item.title}
              image={item.image}
              desc={item.description}
              date={item.date}
              button={item.button}
              link={item.link}
              index={index}
            />
          </SwiperSlide>
        ))}
        <div className="swiper-pagination"></div>
      </Swiper>
    </div>
  );
};

export default NewsAnouncements;
