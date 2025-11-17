import Image from "next/image";
import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import "./slug-for-new.scss";

const SlugForNews = ({ currentNews }) => {
  return (
    <Container className="mb-5 mt-5">
      <Row xs={1} md={2}>
        <Col>
          <Image
            src={`/img/news/${currentNews.image}`}
            alt={currentNews.title}
            width={800}
            height={400}
            className="w-100 rounded shadow mb-4 mt-5"
            style={{ objectFit: "cover" }}
          />
        </Col>
        <Col className="d-flex flex-column justify-content-center align-items-center">
          <p className="lead text-center  ">
            {currentNews.description}
          </p>
          <p className="text-center  mt-3">{currentNews.date}</p>
        </Col>
      </Row>
    </Container>
  );
};

export default SlugForNews;
