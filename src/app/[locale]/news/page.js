import { News } from "@/components/news/news";
import { PageHeader } from "@/components/common/page-header/page-header";
import { Spacer } from "@/components/common/spacer";

import React from "react";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({ params }) {
  const t = await getTranslations("news");

  return {
    title: t("title"),
    description: t("description"),
    openGraph: {
      title: t("title"),
      description: t("description"),
      image: t("image"),
    },
  };
}

export default async function Page({ params }) {
  const t = await getTranslations("news");
  return (
    <>
      <PageHeader
        title={t("title")}
        backgroundImage={`/img/page-header/${t("image")}`}
      />
      <Spacer />
      <News params={params} />
    </>
  );
};


