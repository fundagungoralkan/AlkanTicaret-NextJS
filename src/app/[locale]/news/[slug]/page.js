import { notFound } from "next/navigation";
import { getNewsData } from "@/helpers/mixins";
import { Container, Row, Col } from "react-bootstrap";
import { PageHeader } from "@/components/common/page-header/page-header";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { useTranslations } from "next-intl";
import SlugForNews from "@/components/news/slug-for-news";

export async function generateMetadata({ params }) {
  const t = await getTranslations("news");
  const newsList = getNewsData(t, `/${params.locale}`);
  const currentNews = newsList.find((item) => item.slug === params.slug);

  if (!currentNews) {
    return {
      title: "News Not Found",
      description: "The requested news item could not be found.",
    };
  }

  return {
    title: `${currentNews.title} | News`,
    description: currentNews.description,
    openGraph: {
      title: currentNews.title,
      description: currentNews.description,
      images: [`/img/news/${currentNews.image}`],
    },
  };
}

export default function Page({ params }) {
  const t = useTranslations("news");
  const currentPath = `/${params.locale}`;
  const newsList = getNewsData(t, currentPath);

  if (!params?.slug || !params?.locale) {
    return notFound();
  }

  const currentNews = newsList.find((item) => item.slug === params.slug);

  if (!currentNews) {
    return notFound();
  }

  return (
    <>
      <PageHeader backgroundImage={`/img/news/${currentNews.image}`}  title={currentNews.title}/>

      <SlugForNews currentNews={currentNews} />
    </>
  );
}
