"use client";
import React, { useState } from "react";
import { Container, Navbar, Offcanvas } from "react-bootstrap";
import Logo from "../header/logo";
import NavbarChild from "./navbar-child";
import "./navbar-parent.scss";
import LangSwitcher from "../language-switcher/languageSwitcher";

const NavbarParent = () => {
  const [showOffcanvas, setShowOffcanvas] = useState(false);

  const handleCloseOffcanvas = () => setShowOffcanvas(false);
  const handleToggleOffcanvas = () => setShowOffcanvas(!showOffcanvas);

  return (
    <Navbar
      expand="lg"
      className="shadow navbar-fixed-top"
      fixed="top"
      collapseOnSelect
    >
      <Container fluid className="d-flex align-items-center justify-content-between">
        <Logo />

        <Navbar.Toggle 
          aria-controls="main-manubar" 
          onClick={handleToggleOffcanvas} 
        />

        <Navbar.Offcanvas
          id="main-manubar"
          aria-labelledby="main-menubar-title"
          placement="end"
          show={showOffcanvas}
          onHide={handleCloseOffcanvas}
        >
          <Offcanvas.Header className="mt-2" closeButton>
            <Offcanvas.Title id="main-menubar-title">
              <Logo />
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body className="mobile-menu-container">
            <div className="d-lg-none mobile-lang-switcher mb-3">
              <LangSwitcher />
            </div>
            <NavbarChild 
              className="justify-content-center flex-grow-1" 
              onLinkClick={handleCloseOffcanvas} 
            />
            <div className="d-none d-lg-block desktop-lang-switcher ms-auto">
              <LangSwitcher />
            </div>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
};

export default NavbarParent;