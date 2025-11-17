"use client";
import React, { useState } from "react";
import { useTranslations } from "next-intl";
import Sidebar from "./side-bar";
import { getAboutData } from "@/helpers/mixins";
const AboutContent = ({ params }) => {
  const t = useTranslations("company");
  const locale = params.locale;
  const currentPath = `/${locale}/about-us`;
  const [activeSection, setActiveSection] = useState("about");

  const aboutData = getAboutData(t);


  const renderContent = () => {
    switch (activeSection) {
      case "about":
        return (
          <article className="content-section">
            <h2>{t("about_title")}</h2>
            <p>{t("about_desc")}</p>
          </article>
        );
      case "solutions":
        return (
          <section className="content-section">
            <h2>{t("solutions_title")}</h2>
            <p>{t("solutions_desc")}</p>
          </section>
        );
      case "mission":
        return (
          <section className="content-section">
            <h2>{t("mission_title")}</h2>
            <p>{t("mission_desc")}</p>
          </section>
        );
      case "vision":
        return (
          <section className="content-section">
            <h2>{t("vision_title")}</h2>
            <p>{t("vision_desc")}</p>
          </section>
        );
   
      default:
        return null;
    }
  };

  return (
    <main className="aboutContainer">
      <nav>
        <Sidebar
          currentPath={currentPath}
          onSectionChange={setActiveSection}
          activeSection={activeSection}
        />
      </nav>
      <article className="contentWrapper">{renderContent()}</article>
    </main>
  );
};

export default AboutContent;
