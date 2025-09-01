import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import axios from 'axios';
import '../styles/App.css';

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/projects');
        setProjects(response.data);
      } catch (error) {
        console.error('Error fetching projects:', error);
        // Fallback for demonstration if backend is not running
        setProjects([
          { _id: '1', title: 'E-commerce Platform', description: 'A full-stack e-commerce solution built with React, Node.js, and MongoDB.', image: 'https://via.placeholder.com/400x250/4ecdc4/ffffff?text=Project+1' },
          { _id: '2', title: 'Task Management App', description: 'A responsive task management application using Vue.js and Laravel.', image: 'https://via.placeholder.com/400x250/2c2f33/ffffff?text=Project+2' },
          { _id: '3', title: 'Social Media Dashboard', description: 'An interactive dashboard for social media analytics built with Angular and GraphQL.', image: 'https://via.placeholder.com/400x250/4ecdc4/ffffff?text=Project+3' },
        ]);
      }
    };
    fetchProjects();
  }, []);

  return (
    <section id="projects" className="py-5 bg-light animate__animated animate__fadeInUp">
      <Container>
        <h2 className="text-center mb-5 section-title">My Projects</h2>
        <Row>
          {projects.map((project) => (
            <Col md={4} key={project._id} className="mb-4 animate__animated animate__zoomIn">
              <Card className="project-card shadow-sm h-100">
                <Card.Img variant="top" src={project.image || 'https://via.placeholder.com/400x250/cccccc/ffffff?text=No+Image'} alt={project.title} />
                <Card.Body>
                  <Card.Title className="fw-bold">{project.title}</Card.Title>
                  <Card.Text>{project.description}</Card.Text>
                  {/* Add links to live demo or GitHub if available */}
                  {/* <Button variant="primary" size="sm" className="me-2">Live Demo</Button>
                  <Button variant="outline-secondary" size="sm">GitHub</Button> */}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Projects;