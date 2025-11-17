"use client";
import React from "react";
import { Container } from "react-bootstrap";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { getSectorsData } from "@/helpers/mixins";
import SectorCard from "./sector-card";
import { SectionHeader } from "../common/section-header/section-header";
import { Spacer } from "../common/spacer";

const Sectors = () => {
  const t = useTranslations("home");
  const pathname = usePathname();
  const sectors = getSectorsData(t, pathname);

  // Sektör verilerini SectorCard bileşenine tek bir prop olarak gönder
  return (
    <Container>
      <SectionHeader title={t("homepage_second_part")} />
      <Spacer height={60} />
      <SectorCard sectors={sectors} />
    </Container>
  );
};

export default Sectors;
