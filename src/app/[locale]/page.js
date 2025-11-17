import Banner from "@/components/home/Banner";
import Sectors from "@/components/sectors/sectors";
import { Spacer } from "@/components/common/spacer";
import NewsAnouncements from "@/components/news/news-anouncements";
import Products from "@/components/products/products";
import Linecards from "@/components/linecards/linecards";

export default function Home() {
  return (
    <>
      <Banner />
      <Spacer />
      <Sectors />
      <Spacer />
      <Products />
      <Spacer />
      <NewsAnouncements />
      <Spacer />
      <Linecards />
      <Spacer />
    </>
  );
}
