// products-card.js
import React from 'react';
import { Card, CardBody, CardFooter, CardText, CardTitle } from "react-bootstrap";
import './products.scss';
import Image from 'next/image';

const ProductsCard = ({ image, title }) => {
  return (
    <Card className="slider-card special-card">
      <CardBody >
        <CardText className="card-content">
          <Image
            src={`/img/products/${image}`}
            alt={title}
            width={100}
            height={100}
          />
        </CardText>
      </CardBody>
      <CardFooter>
       <CardTitle className="card-title">{title}</CardTitle>
      </CardFooter>
    </Card>
  );
}

export default ProductsCard;  // Doğru export
