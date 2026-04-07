import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic for handling form submission (e.g., EmailJS)
    console.log("Form Data Submitted:", formData);
    alert("Thank you! Your message has been sent.");
  };

  return (
    <div className="portfolio-container">
      <div className="container-fluid">
        <h2 className="fw-bold mb-4">Get In Touch</h2>
        
        <div className="row g-4">
          {/* Left Side: Contact Form */}
          <div className="col-lg-7">
            <div className="card-custom p-4">
              <h4 className="fw-bold mb-4 text-dark">Send a Message</h4>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Full Name</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Enter your name" 
                    required 
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Email Address</label>
                  <input 
                    type="email" 
                    className="form-control" 
                    placeholder="name@example.com" 
                    required 
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Message</label>
                  <textarea 
                    className="form-control" 
                    rows="5" 
                    placeholder="How can I help you?" 
                    required 
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100 py-2 fw-bold">
                  <i className="bi bi-send-fill me-2"></i>Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Right Side: Contact Info Card (Fix for Overflow) */}
          <div className="col-lg-5">
            <div className="card-custom p-4 bg-primary text-white h-100 d-flex flex-column">
              <h4 className="fw-bold mb-4">Connect with me</h4>
              
              <div className="mb-4">
                <p className="mb-1 opacity-75 small uppercase fw-bold">Email</p>
                <h5 className="contact-info-text">devanshverma0099@gmail.com</h5>
              </div>

              <div className="mb-4">
             <p className="mb-1 opacity-75 small uppercase fw-bold">LinkedIn</p>
               {/* Apply the class here to ensure the long URL breaks into a new line */}
              <h5 className="contact-info-text mb-0">
               <a href="https://linkedin.com/in/devansh-verma" target="_blank" rel="noreferrer" className="text-white text-decoration-none">
               linkedin.com/in/devansh-verma
               </a>
             </h5>
             </div>

              <div className="mt-auto pt-4 border-top border-white-50">
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-geo-alt-fill me-3 fs-5"></i>
                  <span>Noida, Uttar Pradesh, India</span>
                </div>
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-telephone-fill me-3 fs-5"></i>
                  <span>+91-9812660099</span>
                </div>
                <p className="small mb-0 opacity-75 mt-3 italic">
                  I typically respond within 24 hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;