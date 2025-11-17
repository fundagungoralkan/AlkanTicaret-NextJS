import { PageHeader } from "@/components/common/page-header/page-header";
import { Spacer } from "@/components/common/spacer";
import React from "react";
import { getTranslations } from "next-intl/server";
import ProductsForPage from "@/components/products/products-for-page";


export async function generateMetadata({ params }) {
  const t = await getTranslations("products");

  return {
    title: t("title"),
    description: t("description"),
    openGraph: {
      title: t("title"),
      description: t("description"),
      images: [t("image")],
    },
  };
}

export default async function Page ({ params }) {
  const t = await getTranslations("products");
  return (
    <>
   
      <PageHeader
        title={t("title")}
        backgroundImage={`/img/page-header/${t("image")}`}
      />
      <Spacer />
      <ProductsForPage params={params} />
      <Spacer />
    </>
  );
};


