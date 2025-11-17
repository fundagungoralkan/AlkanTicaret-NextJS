"use client"
import { appConfig } from '@/helpers/config'
import React from 'react'
import { Nav } from 'react-bootstrap'

const menuItems = Object.entries(appConfig.contact.info);

const ContactMenu = (props) => {
  return (
    <Nav {...props}>
      {menuItems.map(([key, item]) => {
        const Icon = item.icon; // İkonu bir component olarak al
        return (
          <Nav.Link href={item.link} key={key}>
            <Icon style={{ marginRight: 8 }} /> {item.value}
          </Nav.Link>
        );
      })}
    </Nav>
  );
};

export default ContactMenu;