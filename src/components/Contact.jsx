import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import axios from 'axios';
import '../styles/App.css'; // For general styles and animations

const Contact = ({ email, whatsapp, linkedin }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // 'success', 'error', 'sending'
  const [backendContact, setBackendContact] = useState(null);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/contact');
        setBackendContact(response.data);
      } catch (error) {
        console.error('Error fetching contact info from backend:', error);
      }
    };
    fetchContact();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      // For a real-world scenario, you'd send this to your backend,
      // which would then send the email.
      // For this example, we'll simulate it.
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call

      // In a real application, your backend would handle sending the email.
      // Here's how you might trigger it with an API call:
      /*
      const response = await axios.post('http://localhost:5000/api/send-email', formData);
      if (response.data.success) {
        setStatus('success');
      } else {
        setStatus('error');
      }
      */

      setStatus('success');
      setFormData({ name: '', email: '', message: '' }); // Clear form

    } catch (error) {
      console.error('Error sending message:', error);
      setStatus('error');
    }
  };

  const getEmailLink = () => {
    const recipient = email || (backendContact ? backendContact.email : 'geobene13@gmail.com');
    const subject = encodeURIComponent("Portfolio Inquiry from your Website");
    const body = encodeURIComponent(`Hi Nnamdi,\n\nI'm writing to you from your portfolio website. I'm interested in...\n\nMy name is ${formData.name},\nMy email is ${formData.email}.\n\nMessage:\n${formData.message}`);
    return `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  const getWhatsAppLink = () => {
    const number = whatsapp || (backendContact ? backendContact.whatsapp : '+2348133710863');
    const message = encodeURIComponent("Hello Nnamdi, I visited your portfolio and would like to connect.");
    return `https://wa.me/${number}?text=${message}`;
  };

  return (
    <section id="contact" className="py-5 animate__animated animate__fadeInUp">
      <Container>
        <h2 className="text-center mb-4 section-title">Contact Me</h2>
        <Row className="justify-content-center">
          <Col md={8}>
            <p className="text-center mb-4">I'd love to hear from you! Feel free to reach out for collaborations, project inquiries, or just to say hello.</p>
            {status === 'success' && <Alert variant="success">Your message has been sent successfully!</Alert>}
            {status === 'error' && <Alert variant="danger">Failed to send message. Please try again or use the direct contact options.</Alert>}
            {status === 'sending' && <Alert variant="info">Sending your message...</Alert>}

            <Form onSubmit={handleSubmit} className="contact-form p-4 shadow-sm rounded">
              <Form.Group className="mb-3" controlId="formName">
                <Form.Label>Name</Form.Label>
                <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your Email" required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formMessage">
                <Form.Label>Message</Form.Label>
                <Form.Control as="textarea" name="message" value={formData.message} onChange={handleChange} rows={5} placeholder="Your Message" required />
              </Form.Group>

              <Button variant="primary" type="submit" disabled={status === 'sending'} className="custom-btn w-100">
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </Button>
            </Form>

            <div className="mt-4 text-center">
              <p className="mb-2">Or connect with me directly:</p>
              <a href={getEmailLink()} className="btn btn-outline-primary me-2 mb-2 custom-btn-outline" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-envelope-fill me-2"></i>Email Me
              </a>
              <a href={getWhatsAppLink()} className="btn btn-outline-success me-2 mb-2 custom-btn-outline" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-whatsapp me-2"></i>WhatsApp Me
              </a>
              <a href={linkedin} className="btn btn-outline-info mb-2 custom-btn-outline" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-linkedin me-2"></i>LinkedIn
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;