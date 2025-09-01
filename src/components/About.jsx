import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import axios from 'axios';
import '../styles/App.css';

const About = () => {
  const [aboutContent, setAboutContent] = useState('');

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/about');
        setAboutContent(response.data.content);
      } catch (error) {
        console.error('Error fetching about content:', error);
        setAboutContent("I'm a passionate Full Stack Developer with expertise in building dynamic and responsive web applications. I love bringing ideas to life through code and continuously learning new technologies. My goal is to create impactful and user-friendly digital experiences.");
      }
    };
    fetchAbout();
  }, []);

  return (
    <section id="about" className="py-5 bg-light animate__animated animate__fadeInUp">
      <Container>
        <h2 className="text-center mb-4 section-title">About Me</h2>
        <Row className="justify-content-center">
          <Col md={8} className="text-center">
            <p className="lead">{aboutContent}</p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;