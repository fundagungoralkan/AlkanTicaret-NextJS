"use client";
import emailjs from "@emailjs/browser";
import { Button, Col, Form, InputGroup, Row } from "react-bootstrap";
import { useState } from "react";
import { FaPhone, FaRegUser } from "react-icons/fa";
import { FaRegMessage } from "react-icons/fa6";
import {
  MdCorporateFare,
  MdOutlineProductionQuantityLimits,
  MdOutlineMailOutline,
} from "react-icons/md";
import { TbBrandAnsible } from "react-icons/tb";
import { BsCalendarDate } from "react-icons/bs";
import { GiPriceTag } from "react-icons/gi";
import "./contact-form.scss";
import { useTranslations } from "next-intl";
import Swal from "sweetalert2";

const ContactForm = () => {
  const t = useTranslations("contact");
  const [validated, setValidated] = useState(false);

  const sendEmail = (e) => {
    const form = e.currentTarget;
    e.preventDefault();

    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    emailjs
      .sendForm(
        "service_8hm8gd9",
        "template_nufqgk2",
        e.target,
        "BwqXwMNptNPOiMzxD"
      )
      .then(
        () => {
          Swal.fire({
            title: t("contact_message"),
            icon: "success",
            draggable: true,
          });
        },
        () => {
          Swal.fire({
            title: t("contact_error"),
            icon: "error",
            draggable: true,
          });
        }
      );

    setValidated(false);
    e.target.reset();
  };

  return (
    <div className="contact-form">
      <Form noValidate validated={validated} onSubmit={sendEmail}>
        <Row className="g-2">
          {/* İsim Alanı */}
          <Col md={12}>
            <InputGroup className="mb-3">
              <InputGroup.Text>
                <FaRegUser />
              </InputGroup.Text>
              <Form.Control
                required
                type="text"
                name="name"
                placeholder={t("contact_name")}
                minLength={2} // Minimum 2 karakter
                title={t("contact_name_validation")} // Hata mesajı
              />
              <Form.Control.Feedback type="invalid" className="feedback-input">
                {t("required_field")}
              </Form.Control.Feedback>
            </InputGroup>
          </Col>

          {/* Şirket İsmi */}
          <Col md={12}>
            <InputGroup className="mb-3">
              <InputGroup.Text>
                <MdCorporateFare />
              </InputGroup.Text>
              <Form.Control
                required
                type="text"
                name="company-name"
                placeholder={t("contact_company")}
              />
              <Form.Control.Feedback type="invalid" className="feedback-input">
                {t("required_field")}
              </Form.Control.Feedback>
            </InputGroup>
          </Col>

          {/* Telefon Numarası */}
          <Col md={6}>
            <InputGroup className="mb-3">
              <InputGroup.Text>
                <FaPhone />
              </InputGroup.Text>
              <Form.Control
                type="number"
                name="phone"
                placeholder={t("contact_phone")}
                required
                pattern="\d{10,15}" // 10-15 arası rakam
                title={t("contact_phone_validation")} // Hata mesajı
              />
              <Form.Control.Feedback type="invalid" className="feedback-input">
                {t("required_field")}
              </Form.Control.Feedback>
            </InputGroup>
          </Col>

          {/* E-posta */}
          <Col md={6}>
            <InputGroup className="mb-3">
              <InputGroup.Text>
                <MdOutlineMailOutline />
              </InputGroup.Text>
              <Form.Control
                required
                type="email"
                name="email"
                placeholder={t("contact_email")}
              />
              <Form.Control.Feedback type="invalid" className="feedback-input">
                {t("required_field")}
              </Form.Control.Feedback>
            </InputGroup>
          </Col>

          {/* Mesaj */}
          <Col md={12}>
            <InputGroup className="mb-3">
              <InputGroup.Text>
                <FaRegMessage />
              </InputGroup.Text>
              <Form.Control
                required
                as="textarea"
                name="message"
                placeholder={t("contact_product_message")}
                rows={4}
                minLength={10} // Minimum 10 karakter
                title={t("contact_message_validation")} // Hata mesajı
              />
              <Form.Control.Feedback type="invalid" className="feedback-input">
                {t("required_field")}
              </Form.Control.Feedback>
            </InputGroup>
          </Col>

          {/* Marka */}
          <Col md={6}>
            <InputGroup className="mb-3">
              <InputGroup.Text>
                <TbBrandAnsible />
              </InputGroup.Text>
              <Form.Control
                required
                type="text"
                name="brand"
                placeholder={t("contact_brand_name")}
              />
              <Form.Control.Feedback type="invalid" className="feedback-input">
                {t("required_field")}
              </Form.Control.Feedback>
            </InputGroup>
          </Col>

          {/* Ürün Kodu */}
          <Col md={6}>
            <InputGroup className="mb-3">
              <InputGroup.Text>
                <FaRegUser />
              </InputGroup.Text>
              <Form.Control
                required
                type="text"
                name="code"
                placeholder={t("contact_product_code")}
              />
              <Form.Control.Feedback type="invalid" className="feedback-input">
                {t("required_field")}
              </Form.Control.Feedback>
            </InputGroup>
          </Col>

          {/* Miktar */}
          <Col md={6}>
            <InputGroup className="mb-3">
              <InputGroup.Text>
                <MdOutlineProductionQuantityLimits />
              </InputGroup.Text>
              <Form.Control
                required
                type="text"
                name="quantity"
                placeholder={t("contact_quantity")}
              />
              <Form.Control.Feedback type="invalid" className="feedback-input">
                {t("required_field")}
              </Form.Control.Feedback>
            </InputGroup>
          </Col>

          {/* Tarih */}
          <Col md={6}>
            <InputGroup className="mb-3">
              <InputGroup.Text>
                <BsCalendarDate />
              </InputGroup.Text>
              <Form.Control
                required
                type="date"
                name="date"
                placeholder={t("contact_date")}
              />
              <Form.Control.Feedback type="invalid" className="feedback-input">
                {t("required_field")}
              </Form.Control.Feedback>
            </InputGroup>
          </Col>

          {/* Fiyat */}
          <Col md={12}>
            <InputGroup className="mb-3">
              <InputGroup.Text>
                <GiPriceTag />
              </InputGroup.Text>
              <Form.Control
                required
                type="number"
                name="price"
                placeholder={t("contact_price")}
              />
              <Form.Control.Feedback type="invalid" className="feedback-input">
                {t("required_field")}
              </Form.Control.Feedback>
            </InputGroup>
          </Col>

          {/* Gönder Butonu */}
          <Col md={12}>
            <Button type="submit" className="special-button">
              {t("contact_send")}
            </Button>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default ContactForm;
