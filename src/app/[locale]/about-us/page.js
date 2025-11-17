import { getTranslations } from "next-intl/server";
import AboutContent from "@/components/about-us/about-content";
import { PageHeader } from "@/components/common/page-header/page-header";

export async function generateMetadata({ params }) {
  const t = await getTranslations("company");

  return {
    title: t("about_title"),
    description: t("about_desc"),
    openGraph: {
      title: t("about_title"),
      description: t("about_desc"),
      images: [t("about-img")],
    },
  };
}

export default async function Page({ params }) {
  const t = await getTranslations("company");

  return (
    <>
      <PageHeader
        title={t("about")}
        backgroundImage={`/img/page-header/${t("about-img")}`}
      />

      <AboutContent params={params} />
    </>
  );
}
