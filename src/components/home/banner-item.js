import Image from "next/image";
import React from "react";
import Link from "next/link";
import "./banner.scss";

const BannerItem = ({ title, image, desc, button, link }) => {
  return (
    <div className="slide-content">
      <Image
        className="slider-image"
        src={`/img/banner/${image}`}
        alt={title}
        width={1920}
        height={977}
      />

      <div className="text-overlay">
        <h2>{title}</h2>
        <p>{desc}</p>
        <Link href={link}>
          <button className="quote-btn">{button}</button>
        </Link>
      </div>
    </div>
  );
};

export default BannerItem;
