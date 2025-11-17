import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import ShipmentTop from "./shipment-top";
import ShipmentItem from "./shipment-item";
import { useTranslations } from "next-intl";
import { getShipmentsData } from "@/helpers/mixins";
import { Spacer } from "../common/spacer";
import "./shipment.scss";
const Shipments = () => {
  const t = useTranslations("shipments");

  const shipments = getShipmentsData(t);

  return (
    <Container className="text-center mx-auto">
      <ShipmentTop />
      <Spacer />
      <Row xs={1} md={2} lg={3} className="justify-content-center align-items-center ">
        {shipments.map((shipment, index) => (
          <Col key={index} className="mb-5">
            <ShipmentItem image={shipment.image} title={shipment.title} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Shipments;
