"use client";
import React from "react";
import { Nav } from "react-bootstrap";
import { useRouter, usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { getSideBarItems } from "@/helpers/mixins";
import "./side-bar.scss";
import { FaInfoCircle } from "react-icons/fa";
import { FaEye, FaLightbulb } from "react-icons/fa6";

const iconMap = {
  about: <FaInfoCircle />,
  solutions: <FaLightbulb />,
  mission: <FaLightbulb />,
  vision: <FaEye />,

};

const Sidebar = ({ currentPath, onSectionChange, activeSection }) => {

  const t = useTranslations("company");
  const menuItems = getSideBarItems(t, currentPath);

  const handleClick = (path, id) => {
    onSectionChange(id);
  };

  return (
    <Nav className="flex-column sidebar">
      {menuItems.map((item) => (
        <Nav.Link
          key={item.id}
          onClick={() => handleClick(item.path, item.id)}
          className={`sidebar-item ${item.id === activeSection ? "active" : ""}`}
          data-tooltip={item.label}
        >
          <span className="sidebar-icon">
            {iconMap[item.id] }
          </span>
          <span className="sidebar-label">{item.label}</span>
        </Nav.Link>
      ))}
    </Nav>
  );
};

export default Sidebar;