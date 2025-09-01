import React from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import '../styles/App.css';

const Skills = () => {
  const skills = [
    'React', 'Node.js', 'Angular', 'PHP', 'Laravel', 'Vue.js',
    'MySQL', 'GraphQL', 'MongoDB', 'Oracle', 'JavaScript',
    'Bootstrap', 'CSS', 'Express.js', 'RESTful APIs'
  ];

  return (
    <section id="skills" className="py-5 animate__animated animate__fadeInUp">
      <Container>
        <h2 className="text-center mb-4 section-title">My Skills</h2>
        <Row className="justify-content-center">
          <Col md={10} className="text-center">
            {skills.map((skill, index) => (
              <Badge key={index} bg="secondary" className="m-2 p-3 skill-badge animate__animated animate__zoomIn">
                {skill}
              </Badge>
            ))}
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Skills;