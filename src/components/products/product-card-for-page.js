"use client";
import Image from "next/image";
import React from "react";
import { Card } from "react-bootstrap";
import "./product-card-for-page.scss";

const ProductCardForPage = (props) => {
  const { title, image } = props;
  return (
    <Card className="event-card">
      <Card.Body>
        <div className="img-container">
          <Image src={`/img/products/${image}`} fill alt={title} />
        </div>

        <Card.Title>{title}</Card.Title>
      </Card.Body>
    </Card>
  );
};

export default ProductCardForPage;
