"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Slider from "react-slick";
import { Col, Row } from "react-bootstrap";
import "./sector-card.scss";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: index * 0.1 },
  }),
};

const SectorCard = ({ sectors, variant = "default" }) => {
  const [isMobile, setIsMobile] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 576);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
  };

  const renderSectorCard = (sector, index) => (
    <motion.div
      className={`sector-card ${variant}`}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={cardVariants}
      custom={index}
      whileHover={{ scale: variant === "featured" ? 1 : 1.05 }}
    >
      <div className="img-container">
        <Image
          src={`/img/sectors/${sector.image}`}
          fill={variant !== "featured"}
          width={variant === "featured" ? 800 : undefined}
          height={variant === "featured" ? 400 : undefined}
          alt={`Sektör: ${sector.title}`}
          sizes="(max-width: 576px) 100vw, (max-width: 1024px) 50vw, 33vw"
          style={{
            objectFit: "cover",
            height: variant === "featured" ? "300px" : "100%",
          }}
          priority
        />
        {variant !== "featured" && (
          <div className="hover-content">
            <h3 className="hover-title">{sector.title}</h3>
            <Link
              href={sector.link}
              className="info-button"
              aria-label={`${sector.button}: ${sector.title}`}
            >
              {sector.button}
            </Link>
          </div>
        )}
      </div>
      {variant === "featured" ? (
        <div className="featured-content">
          <h1 className="featured-title">{sector.title}</h1>
          <p className="featured-description">{sector.description}</p>
        </div>
      ) : (
        <h4 className="card-title">{sector.title}</h4>
      )}
    </motion.div>
  );

  return (
    <div ref={ref} className="sectors-container">
      {!isMobile || variant === "featured" ? (
        <Row className="justify-content-center">
          {sectors.map((sector, index) => (
            <Col
              key={sector.id}
              className="mb-4"
              xs={12}
              sm={variant === "featured" ? 12 : 6}
              md={variant === "featured" ? 12 : 4}
              lg={variant === "featured" ? 12 : 3}
            >
              {renderSectorCard(sector, index)}
            </Col>
          ))}
        </Row>
      ) : (
        <Slider {...sliderSettings} className="sectors-slider">
          {sectors.map((sector, index) => (
            <div key={sector.id}>{renderSectorCard(sector, index)}</div>
          ))}
        </Slider>
      )}
    </div>
  );
};

export default SectorCard;
