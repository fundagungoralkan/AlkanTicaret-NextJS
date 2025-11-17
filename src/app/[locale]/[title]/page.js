import React from "react";
import { notFound } from "next/navigation";

import { useTranslations } from "next-intl";

import { getSectorsData } from "@/helpers/mixins";
import { PageHeader } from "@/components/common/page-header/page-header";
import { getTranslations } from "next-intl/server";
import SlugForSectors from "@/components/sectors/slug-for-sectors";

// Dynamic metadata generation
export async function generateMetadata({ params }) {
  const { locale, title } = await params; // `await` ekleyin
  const t = await getTranslations("home");
  const sectors = getSectorsData(t, `/${locale}/${title}`);

  const currentSector = sectors.find((sector) => {
    const sectorUrlPath = sector.link.split("/").pop();
    return sectorUrlPath === title;
  });

  if (!currentSector) {
    return {
      title: "Sector Not Found",
      description: "The requested sector could not be found.",
    };
  }

  return {
    title: `${currentSector.title} | Sectors`,
    description: currentSector.description,
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
    ),
    openGraph: {
      title: currentSector.title,
      description: currentSector.description,
      images: currentSector.image
        ? [`/img/sectors/${currentSector.image}`]
        : [],
    },
  };
}
export default function PageWrapper({ params }) {
  const t = useTranslations("home");

  return <PageContent params={params} t={t} />;
}

async function PageContent({ params, t }) {
  const { locale, title } = await params;

  if (!title || !locale) {
    return notFound();
  }

  const currentPath = `/${locale}/${title}`;
  const sectors = getSectorsData(t, currentPath);

  const currentSector = sectors.find((sector) => {
    const sectorUrlPath = sector.link.split("/").pop();
    return sectorUrlPath === title;
  });

  if (!currentSector) {
    return notFound();
  }

  const otherSectors = sectors.filter(
    (sector) => sector.id !== currentSector.id
  );

  return (
    <>
      <PageHeader
        title={t("homepage_second_part")}
        backgroundImage={
          currentSector.image ? `/img/sectors/${currentSector.image}` : ""
        }
      />
      <SlugForSectors
        currentSector={currentSector}
        otherSectors={otherSectors}
      />
    </>
  );
}
