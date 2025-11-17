"use client";

import { appConfig } from "@/helpers/config";
import Link from "next/link";
import React from "react";

const menuItems = Object.entries(appConfig.contact.socialMedia);

const SocialMenu = () => {
  return (
    <nav className="social-menu">
      {menuItems.map(([key, item]) => (
        <Link href={item.url} key={key} className="social-link">
          {React.createElement(item.icon)}
        </Link>
      ))}
    </nav>
  );
};

export default SocialMenu;