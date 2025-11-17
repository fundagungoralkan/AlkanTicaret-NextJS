"use client";
import Image from 'next/image';
import React from 'react';


 const LineCardsCard = ({ image, name }) => {
  return (
    <div className="keen-slider__slide linecard-item" >
      <Image
      src={`/img/linecard/${image}`}
      alt={name}
      width={150}
      height={63}
      className="card-img-top"
      objective="cover"
      />

    </div>
  )
  
}

export default LineCardsCard;