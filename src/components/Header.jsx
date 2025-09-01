import React from 'react';
import { Container, Row, Col, Button, Image } from 'react-bootstrap';
import '../styles/App.css'; // For general styles and animations

const Header = ({ name, title, image }) => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="hero-section text-white text-center py-5 d-flex align-items-center justify-content-center">
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="order-md-2 mb-4 mb-md-0 d-flex justify-content-center animate__animated animate__fadeInRight">
            {/* Using process.env.PUBLIC_URL for images in the public folder */}
            <Image src={process.env.PUBLIC_URL + image} alt={name} roundedCircle fluid className="profile-image shadow" />
          </Col>
          <Col md={6} className="order-md-1 animate__animated animate__fadeInLeft">
            <h1 className="display-4 fw-bold">{name}</h1>
            <p className="lead">{title}</p>
            <div className="mt-4">
              <Button
                variant="primary"
                className="btn-lg me-3 custom-btn"
                onClick={() => scrollToSection('projects')}
              >
                View My Projects
              </Button>
              <Button
                variant="outline-light"
                className="btn-lg custom-btn-outline"
                onClick={() => scrollToSection('contact')}
              >
                Contact Me
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </header>
  );
};

export default Header;