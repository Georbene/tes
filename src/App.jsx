import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import axios from 'axios';
import './styles/App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'animate.css'; // Import Animate.css for animations

function App() {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/config'); // Ensure this matches your backend port
        setConfig(response.data);
      } catch (error) {
        console.error('Error fetching config:', error);
        // Fallback to default if backend is not running or config not found
        setConfig({ primaryColor: '#2c2f33', secondaryColor: '#4ecdc4', fontFamily: '"Lato", sans-serif' });
      }
    };
    fetchConfig();
  }, []);

  if (!config) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="ms-3">Loading portfolio configuration...</p>
      </div>
    );
  }

  const rootStyle = {
    '--primary-color': config.primaryColor,
    '--secondary-color': config.secondaryColor,
    '--font-family': config.fontFamily,
  };

  return (
    <div className="App" style={rootStyle}>
      <Header
        name="NNAMDI GEORGE BENEDICT"
        title="Full Stack Developer"
        image="/assets/nnamdi.jpg" // Ensure this path is correct relative to public folder
      />
      <main>
        {/* Each section now has an ID for smooth scrolling */}
        <About />
        <Skills />
        <Projects />
        <Contact
          email="geobene13@gmail.com"
          whatsapp="+2348133710863"
          linkedin="https://www.linkedin.com/in/nnamdi-george-benedict-your-profile-url/" // IMPORTANT: Replace with your actual LinkedIn URL
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;