import { PageHeader } from "@/components/common/page-header/page-header";
import { Spacer } from "@/components/common/spacer";
import { Contact } from "@/components/contact/contact";
import { getTranslations } from 'next-intl/server';
import { useTranslations } from "next-intl";
import React from "react";

export async function generateMetadata({ params }) {
  const t = await getTranslations("home");

  return {
    title: t("contact_information"),
    description: t("corporate_text"),
    openGraph: {
      title: t("contact_information"),
      description: t("corporate_text"),
    },
  };
}

export default async function Page ( { params }) {
  const t = await getTranslations("home");
  return (
    <div>
      <PageHeader
        title={t("contact_information")}
        backgroundImage={`/img/page-header/${t("contact_image")}`}
      />
      <Spacer />
      <Contact params={params} />
    </div>
  );
};


