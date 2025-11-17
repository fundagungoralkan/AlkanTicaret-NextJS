"use client";
import React from 'react';
import Link from "next/link";
import Image from "next/image";
import "./news-anouncements.scss";

import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: index * 0.1,
    },
  }),
};

const NewsAnouncementsItem = ({ title, image, desc, date, button, link, index }) => {
  // Açıklamayı kısaltma fonksiyonu
  const truncateDescription = (desc, length) => {
    return desc.length > length ? desc.substring(0, length) + "[...]" : desc;
  };


  return (
    <motion.div
      className="news-content"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={cardVariants}
      custom={index}
    >
      <Image
        className="slider-news-image"
        src={`/img/news/${image}`}
        alt={title}
        width={1920}
        height={977}
      />
      <div className="text-date">
        <h2>{title}</h2>
        <p>{truncateDescription(desc, 30)}</p>
        <p>{date}</p>
        <Link href={link}>
          <button className="quote-btn2">{button}</button>
        </Link>
      </div>
    </motion.div>
  );
};

export default NewsAnouncementsItem;
