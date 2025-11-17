import Image from "next/image";
import React from "react";
import { Card, CardTitle } from "react-bootstrap";
import "./shipment-item.scss";

const ShipmentItem = ({ image, title }) => {
  return (
    <Card className="shipment-item ">
      <Image
        src={`/img/shipments/${image}`}
        alt=""
        width={335}
        height={305}
        objectFit="cover"
      />
      <CardTitle className="p-4">{title}</CardTitle>
    </Card>
  );
};

export default ShipmentItem;
