import React from 'react';
import { Link, useLocation } from 'react-router-dom';

// 1. IMPORTANT: Import your specific JPEG file
import myPhoto from '../assets/my.jpeg'; 

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: 'bi-house' },
    { name: 'Skills', path: '/skills', icon: 'bi-tools' },
    { name: 'Certifications', path: '/certifications', icon: 'bi-patch-check' }, // Added Certifications link
    { name: 'Contact', path: '/contact', icon: 'bi-envelope' }
  ];

  return (
    <nav className="sidebar shadow-lg">
      <div className="profile-header text-center mb-4">
        {/* 2. Framed avatar with shadow for a pro look */}
        <div className="profile-pic-frame mx-auto shadow">
          {/* 3. Use the imported variable name here */}
          <img 
            src={myPhoto} 
            alt="Devansh Verma" 
            className="profile-img" 
          />
        </div>
        <h5 className="mt-3 fw-bold text-white mb-0">Devansh Verma</h5>
        <small className="text-primary-light">Full Stack Developer</small>
      </div>

      <div className="nav flex-column mb-3">
        {navLinks.map((link) => (
          <Link 
            key={link.name} 
            to={link.path} 
            className={`nav-link-custom ${location.pathname === link.path ? 'active' : ''}`}
          >
            <i className={`bi ${link.icon} me-2`}></i> {link.name}
          </Link>
        ))}
      </div>

      {/* CV Download Button */}
      <div className="px-3 mb-4">
        <a 
          href="/Devansh_Verma_CV.pdf" 
          download="Devansh_Verma_CV.pdf"
          className="btn btn-outline-primary w-100 btn-sm d-flex align-items-center justify-content-center py-2"
        >
          <i className="bi bi-download me-2"></i> Download CV
        </a>
      </div>

      {/* Mini-Contact Card with your details */}
      <div className="contact-mini-card p-3 mt-auto">
        <p className="small fw-bold mb-2 text-white-50 text-uppercase">Quick Contact</p>
        <div className="d-flex align-items-center mb-2 text-white">
          <i className="bi bi-telephone-fill me-2 text-primary"></i>
          <span className="small">+91-9812660099</span>
        </div>
        <div className="d-flex align-items-center text-white">
          <i className="bi bi-geo-alt-fill me-2 text-primary"></i>
          <span className="small">Noida, India</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;