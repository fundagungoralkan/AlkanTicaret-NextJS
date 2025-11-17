"use client";
import { getMenuItems } from "@/helpers/mixins";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Nav } from "react-bootstrap";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import "./navbar-child.scss";

const NavbarChild = ({ onLinkClick, ...props }) => {
  const t = useTranslations("mainMenu");
  const pathname = usePathname();
  const menuItems = getMenuItems(t, pathname);

  const [openDropdown, setOpenDropdown] = useState(null);
  const timeoutRef = useRef(null);
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 992);
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const handleMouseEnter = (title) => {
    if (isLargeScreen) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setOpenDropdown(title);
      }, 200);
    }
  };

  const handleMouseLeave = () => {
    if (isLargeScreen) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setOpenDropdown(null);
      }, 300);
    }
  };

  const handleClick = (title) => {
    if (!isLargeScreen) {
      clearTimeout(timeoutRef.current);
      setOpenDropdown(openDropdown === title ? null : title);
    }
  };

  const handleLinkClick = () => {
    setOpenDropdown(null);
    if (onLinkClick && !isLargeScreen) {
      onLinkClick();
    }
  };

  return (
    <Nav {...props}>
      {menuItems.map((item) =>
        item.children ? (
          <div
            key={item.title}
            className={`nav-item dropdown-wrapper position-static ${
              !isLargeScreen ? "mobile-dropdown" : ""
            }`}
          >
            <div
              className="dropdown-area"
              onMouseEnter={() => handleMouseEnter(item.title)}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className="nav-link dropdown-toggle btn btn-link"
                id={`nav-dropdown-${item.title}`}
                aria-expanded={openDropdown === item.title}
                onClick={() => handleClick(item.title)}
                aria-haspopup="true"
              >
                {item.title}
                {!isLargeScreen && (
                  <span className="dropdown-arrow ms-2">▼</span>
                )}
              </button>

              <div
                className={`dropdown-menu mega-menu ${
                  isLargeScreen ? "fullscreen" : ""
                } ${openDropdown === item.title ? "show" : ""}`}
                aria-labelledby={`nav-dropdown-${item.title}`}
              >
                <div className="container-fluid">
                  <div className="row">
                    {isLargeScreen && (
                      <div className="col-lg-3 d-none d-lg-block">
                        <Image
                          src="/img/menu-pic.png"
                          alt={item.title}
                          width={300}
                          height={300}
                          priority
                          className="img-fluid menu-image"
                        />
                      </div>
                    )}
                    <div className={isLargeScreen ? "col-lg-9" : "col-12"}>
                      <div className="row menu-items-container">
                        {item.children.map((subItem) => (
                          <div
                            className="col-lg-4 col-md-6 menu-item"
                            key={subItem.link}
                          >
                            <Link
                              href={subItem.link}
                              className={`dropdown-item ${
                                pathname === subItem.link ? "active" : ""
                              }`}
                              onClick={handleLinkClick}
                            >
                              {subItem.title}
                            </Link>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <Nav.Link
            as={Link}
            href={item.link}
            key={item.link}
            className={pathname === item.link ? "active" : ""}
            onClick={handleLinkClick}
          >
            {item.title}
          </Nav.Link>
        )
      )}
    </Nav>
  );
};

export default NavbarChild;