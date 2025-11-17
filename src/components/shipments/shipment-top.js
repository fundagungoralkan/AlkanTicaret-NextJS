import { useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";
import { Spacer } from "../common/spacer";
import "./shipment-top.scss";

const ShipmentTop = () => {
  const t = useTranslations("shipments");
  return (
    <div className="shipment-top">
      <p className="shipment-desc">{t("desc")}</p>
      <Spacer height={50} />
      <Image
        src={`/img/shipments/${t("image-for-page")}`}
        alt={t("title")}
        width={866}
        height={433}
        className="shipment-img"
      />
    </div>
  );
};

export default ShipmentTop;
