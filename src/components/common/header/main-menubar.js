"use client";
import React, { useEffect, useState } from "react";
import MainMenuItem from "./main-menu-item";

import { Container, Nav, Navbar, Offcanvas } from "react-bootstrap";
import Logo from "./logo";

import LangSwitcher from "../language-switcher/languageSwitcher";

const MainMenuBar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Navbar
      expand="lg"
      className={`custom-navbar ${scrolled ? "scrolled" : ""}`}
      collapseOnSelect
    >
      <Container fluid>
        <Logo />
        <div className="nav-wrapper">
          <Navbar.Toggle aria-controls={`main-menubar`} />
          <Navbar.Offcanvas
            id={`main-manubar`}
            aria-labelledby={`main-menubar-title`}
            placement="end"
          >
            <Offcanvas.Header >
              <Offcanvas.Title id={`main-menubar-title`}>
                <Logo />
              </Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
              <MainMenuItem />
              <LangSwitcher />
             
            </Offcanvas.Body>
          </Navbar.Offcanvas>
        </div>
      </Container>
    </Navbar>
  );
};
export default MainMenuBar;
