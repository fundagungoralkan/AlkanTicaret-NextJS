
"use client";
import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import { ContactMap } from "./map";
import "./contact.scss";
import ContactMenu from "./contact-menu";
import ContactForm from "./contact-form";
import { useTranslations } from "next-intl";

export const Contact = () => {
   const t = useTranslations("contact");
  return (
    <div className="contact">
      <Container>
        <Row>
          <Col lg={7}>
            <h2>{t("contact_title")}</h2>
            <ContactForm />
          </Col>

          <Col lg={5}>
            <h2>{t("contact_title2")}</h2>
            <ContactMenu className="flex-column" />
          </Col>
        </Row>
      </Container>
      <ContactMap />
    </div>
  );
};
