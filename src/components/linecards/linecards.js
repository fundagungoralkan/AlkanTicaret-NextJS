"use client";


import React, { useEffect } from "react";
import "keen-slider/keen-slider.min.css";
import linecardData from "@/helpers/data/linecard.json";
import { Container } from "react-bootstrap";
import LineCardsCard from "./linecards-card";
import { useKeenSlider } from "keen-slider/react";
import "./linecard.scss";

const Linecards = () => {
  const [sliderRef, slider] = useKeenSlider({
    loop: true,
    mode: "free",
    slides: {
      perView: 5,
      spacing:2,
      
    },
 
 } );

  useEffect(() => {
    const interval = setInterval(() => {
      slider.current?.next(); // Slider'ı otomatik olarak bir sonraki slayta geçirecek
    }, 3000); // 3 saniyede bir geçiş yapar

    // Cleanup interval
    return () => clearInterval(interval);
  }, [slider]);
  return (
    <Container ref={sliderRef} className=" linecards-container"  >
      <div className="keen-slider keen-slider__stage" >
         {linecardData.map((item, index) => (
        <LineCardsCard image={item.image} name={item.name} key={index} />
      ))}
      </div>
      
    </Container>
  );
};

export default Linecards;
