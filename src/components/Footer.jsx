import React from 'react';
import { Container } from 'react-bootstrap';
import '../styles/App.css';

const Footer = () => {
  return (
    <footer className="footer-section py-4 text-white text-center">
      <Container>
        <p>&copy; {new Date().getFullYear()} NNAMDI GEORGE BENEDICT. All rights reserved.</p>
        <p>Built with React & Bootstrap</p>
      </Container>
    </footer>
  );
};

export default Footer;