import Shipments from "@/components/shipments/shipments";
import { PageHeader } from "@/components/common/page-header/page-header";
import { Spacer } from "@/components/common/spacer";
import { getTranslations } from "next-intl/server";
import React from "react";


export async function generateMetadata({ params }) {
  const t = await getTranslations("shipments");

  return {
    title: t("title"),
    description: t("desc"),
    openGraph: {
      title: t("title"),
      description: t("desc"),
      images: [t("image")],
    },
  };
}

export default async function Page({ params }) {
  const t = await getTranslations("shipments");
  return (
    <>

      <PageHeader
        title={t("title")}
        backgroundImage={`/img/page-header/${t("image")}`}
      />
      <Spacer />
      <Shipments params={params} />
      <Spacer />
    </>
  );
};


