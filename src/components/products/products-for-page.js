import { getProductsData } from "@/helpers/mixins";
import { useTranslations } from "next-intl";
import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import ProductCardForPage from "./product-card-for-page";

const ProductsForPage = () => {
  const t = useTranslations("products");

  const products = getProductsData(t); 
  return (
    <Container>
      <Row xs={1} md={2} lg={3} xl={4} className="g-4">
        {products.map((item, index) => (
          <Col key={index}>
            <ProductCardForPage {...item} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ProductsForPage;
