"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import "react-vertical-timeline-component/style.min.css";
import "./news-card.scss";
import Image from "next/image";
import Link from "next/link";

const VerticalTimelineElement = dynamic(
  () =>
    import("react-vertical-timeline-component").then(
      (mod) => mod.VerticalTimelineElement
    ),
  { ssr: false }
);

const NewsCard = ({
  title,
  description,
  image,
  role,
  date,
  position = "left",
}) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <div>Loading...</div>;
  }

  return (
    <div className="news-card-container" >
      <VerticalTimelineElement
        position={position}
        icon={
          <Image
            width={100}
            height={100}
            src={`/img/news/${image}`}
            alt={title || "Haber img"}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "50%",
              padding: "0.1rem",
            }}
          />
        }
        contentStyle={{}}
        contentArrowStyle={{}}
        date={date}
        contentClassName="timeline-element"
        contentArrowClassName="timeline-arrow"
      >
        <Image
          width={800}
          height={400}
          className="news-image"
          src={`/img/news/${image}`}
          alt={title || "Haber img"}
        
        />

        <h4 className="title">{title}</h4>
        <p className="description">{description}</p>
      </VerticalTimelineElement>
    </div>
  );
};

export default NewsCard;
