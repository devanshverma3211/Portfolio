import React from 'react';

const Techskills = () => {
  const skills = [
    { category: "Languages", items: ["Java", "Python", "C++", "JavaScript", "SQL"] },
    { category: "Frontend", items: ["React.js", "HTML5", "CSS3", "Bootstrap", "Vite"] },
    { category: "AI & Machine Learning", items: ["TensorFlow", "Keras", "OpenCV", "CNN", "Deep Learning"] },
    { category: "Tools & Databases", items: ["PostgreSQL", "MySQL", "Git/GitHub", "Linux Scripting", "Eclipse IDE"] }
  ];

  return (
    <div className="portfolio-container">
      <h2 className="fw-bold mb-4">Technical Skills</h2>
      <div className="row g-4">
        {skills.map((skillGroup, index) => (
          <div className="col-md-6 col-xl-3" key={index}>
            <div className="card-custom p-4 h-100 border-top border-primary border-4">
              <h5 className="fw-bold text-primary mb-3">{skillGroup.category}</h5>
              <div className="d-flex flex-wrap gap-2">
                {skillGroup.items.map((skill, i) => (
                  <span key={i} className="badge bg-light text-dark border py-2 px-3">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Techskills;