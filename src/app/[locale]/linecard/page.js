import { PageHeader } from "@/components/common/page-header/page-header";
import { Spacer } from "@/components/common/spacer";
import LinecardForPage from "@/components/linecards/linecard-for-page";
import { getTranslations } from "next-intl/server";
import React from "react";

export async function generateMetadata({ params }) {
  const t = await getTranslations("linecard");

  return {
    title: t("linecard_title"),
    description: t("linecard_description"),
    openGraph: {
      title: t("linecard_title"),
      description: t("linecard_description"),
      images: [t("linecard_image")],
    },
  };
}

export default async function Page ( { params }){
  const t = await getTranslations("linecard");

  return (
    <>
      <PageHeader
        title={t("linecard_title")}
        backgroundImage={`/img/page-header/${t("linecard_image")}`}
      />
      <Spacer />
      <LinecardForPage params={params} /> {/* Add the component here */}
      <Spacer />
    </>
  );
};


