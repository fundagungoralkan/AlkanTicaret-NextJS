"use client";

import React, { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import data from "@/helpers/data/linecard.json";
import Image from "next/image";
import "./line-card-for-page.scss";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: index * 0.1 },
  }),
};

const LinecardForPage = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const [isMobile, setIsMobile] = useState(false);
  const [linecardData, setLinecardData] = useState([]);

  useEffect(() => {
    setLinecardData(data);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div ref={ref} className="container linecard-for-page mt-5">
      {linecardData.length === 0 ? (
        <p>Yükleniyor...</p>
      ) : (
        <Row className="g-3">
          {linecardData.map((item) => (
            <Col
              key={item.id}
              xs={6} // Mobil: 2 sütun
              md={4} // Tablet: 3 sütun
              lg={3} // Desktop: 4 sütun
              xl={2} // Büyük ekran: 6 sütun
              className="university-col"
            >
              <motion.div
                className="motion-div"
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                variants={cardVariants}
                custom={item.id}
                whileHover={{ scale: 1.1 }}
              >
                <div className="image-wrapper">
                  <Image
                    src={`/img/linecard/${item.image}`}
                    width={180}
                    height={140}
                    alt={item.name}
                    className="university-logo"
                    style={{ width: "100%", height: "auto" }}
                    priority
                  />
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
};

export default LinecardForPage;
