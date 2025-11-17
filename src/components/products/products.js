"use client";
import React, { useRef } from "react";
import { IoIosArrowBack,IoIosArrowForward  } from "react-icons/io";

import ProductsCard from "./products-card";
import { useTranslations } from "next-intl";
import { getProductsData } from "@/helpers/mixins";
import { SectionHeader } from "../common/section-header/section-header";
import { Spacer } from "../common/spacer";
import Slider from "react-slick";


const Products = () => {
  const t = useTranslations("products");
  const ht = useTranslations("home");
  const products = getProductsData(t); // Buradaki veri doğru mu?

  const sliderRef = useRef(null);

  const settings = {
    focusOnSelect: true,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    speed: 500,
    arrows: false,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 561,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="slider-container container">
      <SectionHeader title={ht("home-page-products-title")} />
      <div className="slider-header">
        <div className="slider-controls">
          <div className="slider-buttons">
            <button
              className="prev-button"
              onClick={() => sliderRef.current?.slickPrev()}
            >
              <IoIosArrowBack />
            </button>
            <button
              className="next-button"
              onClick={() => sliderRef.current?.slickNext()}
            >
              <IoIosArrowForward />
            </button>
          </div>
        </div>
      </div>
      <Spacer height={10} />
      <Slider ref={sliderRef} {...settings} className="slider">
        {products.map((item, index) => (
          <ProductsCard key={index} title={item.title} image={item.image} />
        ))}
      </Slider>
    </div>
  );
};

export default Products;
