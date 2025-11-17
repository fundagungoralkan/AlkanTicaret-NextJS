"use client";

import React, { useState } from "react";
import { Nav, NavDropdown } from "react-bootstrap";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { getMenuItems } from "@/helpers/mixins";

import Image from "next/image";

const MainMenuItem = () => {
  const t = useTranslations("mainMenu");
  const pathname = usePathname();

  const menuItems = getMenuItems(t, pathname);

  const [openDropdown, setOpenDropdown] = useState(null);

  const handleMouseEnter = (title) => {
    setOpenDropdown(title);
  };

  const handleMouseLeave = () => {
    setOpenDropdown(null);
  };

  return (
    <Nav className="custom-nav">
      {menuItems.map((item) =>
        item.children ? (
          <div
            key={item.link}
            className="dropdown-wrapper"
            onMouseEnter={() => handleMouseEnter(item.title)}
            onMouseLeave={handleMouseLeave}
          >
            <NavDropdown
              title={item.title}
              id={`dropdown-${item.title}`}
              show={openDropdown === item.title}
              className="custom-nav-dropdown"
            >
              <div className="custom-dropdown-menu">
                <div className="custom-dropdown-content">
                  <div className="custom-dropdown-image">
                    <Image
                      src="/img/menu-pic.png"
                      alt={item.title}
                      width={300}
                      height={300}
                      priority
                    />
                  </div>
                  <div className="custom-dropdown-items">
                    {item.children.map((child) => (
                      <Link
                        href={child.link}
                        key={child.link}
                        passHref
                        legacyBehavior
                      >
                        <NavDropdown.Item
                          className={`custom-dropdown-item ${
                            pathname === child.link ? "custom-active" : ""
                          }`}
                        >
                          {child.title}
                        </NavDropdown.Item>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </NavDropdown>
          </div>
        ) : (
          <Link href={item.link} key={item.link} passHref legacyBehavior>
            <Nav.Link
              className={`custom-nav-link ${
                pathname === item.link ? "custom-active" : ""
              }`}
            >
              {item.title}
            </Nav.Link>
          </Link>
        )
      )}
    </Nav>
  );
};

export default MainMenuItem;