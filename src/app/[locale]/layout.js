import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { ibmPlexSans } from "@/helpers/fonts";
import "@/styles/index.scss";
import { appConfig } from "@/helpers/config";
import Footer from "@/components/common/footer/Footer";
import NavbarParent from "@/components/common/new-header/navbar-parent";

export const metadata = {
  title: {
    template: `%s| ${appConfig.project.name}`,
    default: appConfig.project.name,
  },
  description: appConfig.project.description,
};

export default async function RootLayout({ children, params }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale)) {
    notFound();
  }

  const messages = await getMessages({ locale });
  return (
    <html lang={locale} className={ibmPlexSans.variable}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <NavbarParent />

          {/*  <MainMenubar /> */}
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
