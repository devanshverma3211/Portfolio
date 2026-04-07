import React from 'react';

const Certifications = () => {
  const certifications = [
    {
      title: "Java Full Stack",
      provider: "Croma Campus",
      date: "Jan 2026",
      icon: "bi-code-slash",
      color: "primary"
    },
    {
      title: "Power BI",
      provider: "Croma Campus",
      date: "Jan 2026",
      icon: "bi-graph-up-arrow",
      color: "primary"
    },
    {
      title: "Advanced Excel",
      provider: "Croma Campus",
      date: "Jan 2026",
      icon: "bi-file-earmark-spreadsheet",
      color: "primary"
    },
    {
      title: "The Bits and Bytes of Computer Networking",
      provider: "Google (Coursera)",
      date: "April 2020",
      icon: "bi-globe",
      color: "info"
    },
    {
      title: "Software Project Management",
      provider: "University of Alberta (Coursera)",
      date: "April 2020",
      icon: "bi-kanban",
      color: "info"
    },
    {
      title: "Innovation & Entrepreneurship",
      provider: "EIT Digital (Coursera)",
      date: "Nov 2020",
      icon: "bi-lightbulb",
      color: "info"
    }
  ];

  return (
    <div className="portfolio-container">
      <div className="mb-5">
        <h2 className="fw-bold mb-2">Certifications</h2>
        <p className="text-muted">Professional credentials and academic honors.</p>
      </div>

      <div className="row g-4">
        {certifications.map((cert, index) => (
          <div className="col-md-6 col-lg-4" key={index}>
            <div className="card-custom p-4 h-100 border-primary-top shadow-sm">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div className={`bg-${cert.color} bg-opacity-10 p-2 rounded-3`}>
                  <i className={`bi ${cert.icon} text-${cert.color} fs-4`}></i>
                </div>
                <span className="badge-date">{cert.date}</span>
              </div>
              
              <h5 className="fw-bold mb-2" style={{ fontSize: '1.1rem', lineHeight: '1.4' }}>
                {cert.title}
              </h5>
              <p className="text-muted small mb-0">
                Issued by: <span className="text-dark fw-semibold">{cert.provider}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Certifications;