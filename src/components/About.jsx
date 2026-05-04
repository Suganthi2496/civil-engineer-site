import React from 'react';
import './About.css';

const About = () => {
  const qualifications = [
    {
      icon: '🎓',
      title: 'Education',
      description: 'Bachelor of Engineering in Civil Engineering with distinction'
    },
    {
      icon: '📜',
      title: 'Certifications',
      description: 'Licensed Professional Engineer (PE) with multiple industry certifications'
    },
    {
      icon: '💼',
      title: 'Experience',
      description: '15+ years of hands-on experience in diverse civil engineering projects'
    },
    {
      icon: '🏆',
      title: 'Recognition',
      description: 'Award-winning projects and recognized excellence in the industry'
    }
  ];

  const values = [
    {
      title: 'Quality',
      description: 'Unwavering commitment to delivering the highest quality in every project'
    },
    {
      title: 'Integrity',
      description: 'Transparent and honest approach in all professional dealings'
    },
    {
      title: 'Innovation',
      description: 'Embracing modern techniques and sustainable engineering solutions'
    },
    {
      title: 'Safety',
      description: 'Prioritizing safety standards and compliance in every aspect of work'
    }
  ];

  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          Dedicated Civil Engineer committed to excellence and innovation
        </p>

        <div className="about-content">
          <div className="about-intro">
            <div className="about-image">
              <div className="image-placeholder">
                <span className="engineer-icon">👷</span>
              </div>
            </div>
            <div className="about-text">
              <h3>Professional Civil Engineer</h3>
              <p>
                With over 15 years of experience in the civil engineering field, I specialize in 
                delivering comprehensive engineering solutions that combine technical expertise 
                with practical innovation. My approach focuses on understanding client needs and 
                translating them into safe, efficient, and cost-effective engineering designs.
              </p>
              <p>
                Throughout my career, I have successfully completed over 200 projects ranging from 
                residential buildings to large-scale infrastructure developments. My commitment to 
                quality, adherence to building codes, and attention to detail have earned the trust 
                of clients and recognition in the industry.
              </p>
              <p>
                I believe in continuous learning and staying updated with the latest engineering 
                practices, technologies, and sustainable building methods to provide the best 
                solutions for every project.
              </p>
            </div>
          </div>

          <div className="qualifications">
            <h3 className="subsection-title">Professional Qualifications</h3>
            <div className="qualifications-grid">
              {qualifications.map((qual, index) => (
                <div key={index} className="qualification-card">
                  <div className="qual-icon">{qual.icon}</div>
                  <h4>{qual.title}</h4>
                  <p>{qual.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="values">
            <h3 className="subsection-title">Core Values</h3>
            <div className="values-grid">
              {values.map((value, index) => (
                <div key={index} className="value-card">
                  <h4>{value.title}</h4>
                  <p>{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

