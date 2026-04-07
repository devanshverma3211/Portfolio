import React from 'react';

const Portfolio = () => {
  return (
    <div className="portfolio-container">
      {/* 1. Header & Summary */}
      <section className="mb-5">
        <h1 className="display-4 fw-bold">Devansh Verma</h1>
        <p className="lead text-primary fw-semibold">Full Stack Developer | AI & ML Enthusiast</p>
        <div className="card-custom p-4">
          <p className="mb-0">
            Passionate Full Stack Developer with a strong foundation in React, Python, and Java. 
            Experienced in building real-time surveillance systems and responsive web applications.
          </p>
        </div>
      </section>

      {/* 2. ALL Technical Projects */}
      <section className="mb-5">
        <h2 className="fw-bold mb-4">Technical Projects</h2>
        <div className="row g-4">
          <div className="col-md-6">
            <div className="card-custom p-4 h-100">
              <h5 className="fw-bold">Plant Disease Detection (CNN)</h5>
              <p className="text-primary small mb-2">Python, TensorFlow, OpenCV</p>
              <p className="small text-muted">Designed and trained a CNN model for classification using dropout and Adam optimizer.</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card-custom p-4 h-100">
              <h5 className="fw-bold">Self Driving Car (Deep Learning)</h5>
              <p className="text-primary small mb-2">Python, Keras, OpenCV</p>
              <p className="small text-muted">Built a CNN-based system to predict steering angles with lane detection and obstacle avoidance.</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card-custom p-4 h-100">
              <h5 className="fw-bold">Uninformed Algorithms Analysis</h5>
              <p className="text-primary small mb-2">Java, Eclipse IDE</p>
              <p className="small text-muted">Developed BFS, DFS, and UCS algorithms to evaluate time complexity and node expansion.</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card-custom p-4 h-100">
              <h5 className="fw-bold">Cipher Decipher</h5>
              <p className="text-primary small mb-2">C/C++, GCC</p>
              <p className="small text-muted">Implemented Caesar, Substitution, and Vigenère Ciphers using file I/O and ASCII operations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ALL Work Experience */}
      <section className="mb-5">
        <h2 className="fw-bold mb-4">Work Experience</h2>
        <div className="row g-4">
          <div className="col-12">
            <div className="card-custom p-4">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h5 className="fw-bold mb-0">IBM Internship — Phemesoft</h5>
                <span className="badge-date">June 2024 – July 2024</span>
              </div>
              <p className="small">Developed real-time surveillance using YOLOv5/v8 and DeepSORT tracking with ROI logic.</p>
            </div>
          </div>
          <div className="col-12">
            <div className="card-custom p-4">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h5 className="fw-bold mb-0">L1 Executive — Bharti Airtel Limited</h5>
                <span className="badge-date">Jan 2022 – March 2023</span>
              </div>
              <p className="small">Managed network operations and technical support at the executive level.</p>
            </div>
          </div>
          <div className="col-12">
            <div className="card-custom p-4">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h5 className="fw-bold mb-0">Full Stack Developer — TPPL (On Site)</h5>
                <span className="badge-date">June 2021 – July 2021</span>
              </div>
              <p className="small">Designed and developed a responsive website using HTML, CSS, JS and integrated MySQL.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Education */}
      <section>
        <h2 className="fw-bold mb-4">Education</h2>
        <div className="row g-4">
          <div className="col-md-6">
            <div className="card-custom p-4 h-100">
              <h6 className="fw-bold mb-1">M.Tech (CSE)</h6>
              <p className="small text-muted">UPES, Dehradun | 2025</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card-custom p-4 h-100">
              <h6 className="fw-bold mb-1">B.Tech (CSE)</h6>
              <p className="small text-muted">UPES, Dehradun | 2022</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;