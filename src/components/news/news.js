"use client";

import React from "react";
import { VerticalTimeline } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import "./news.scss"; // SCSS importu
import NewsCard from "./news-card";
import { useTranslations } from "use-intl";
import { getNewsData } from "@/helpers/mixins";
import { usePathname } from "next/navigation";


export const News = () => {
  const nt = useTranslations("home");
   const t=useTranslations("news");
   const pathname=usePathname(); 
    const news = getNewsData(t,pathname);

  return (
    <div className="news-section" id="Experience">
      <div className="news-wrapper">
        <VerticalTimeline>
          {news.map((item,index) => (
            <NewsCard key={item.title} {...item} 
            position={index % 2 === 0 ? "left" : "right"}
            />
          ))}
        </VerticalTimeline>
      </div>
    </div>
  );
};
