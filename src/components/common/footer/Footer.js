"use client";

import { Col, Row } from 'react-bootstrap';
import SocialMenu from './social-media';
import Copyright from './copyright';
import './footer.scss';

const Footer = () => {
  return (
    <footer className='footer-container'>
     
        <Row className='align-items-center justify-content-center'>
          {/* Large screens (>= 992px): 3 columns */}
          <Col lg={4} className="d-none d-lg-block">
            <Copyright />
          </Col>
          <Col lg={4} className="text-center d-none d-lg-block">
            <SocialMenu />
          </Col>
          <Col lg={4} className="text-end d-none d-lg-block">
            <Copyright />
          </Col>
          
          {/* Small to medium screens (<992px): stacked single column */}
          <Col xs={12} className="d-lg-none text-center">
            <SocialMenu />
          </Col>
          <Col xs={12} className="d-lg-none text-center">
            <Copyright />
          </Col>
        </Row>
     
    </footer>
  );
};

export default Footer;