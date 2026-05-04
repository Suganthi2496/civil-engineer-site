import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: '🏗️',
      title: 'Structural Design',
      description: 'Comprehensive structural engineering solutions for residential, commercial, and industrial buildings. Expert analysis and design using latest codes and standards.'
    },
    {
      icon: '📐',
      title: 'Site Planning & Development',
      description: 'Complete site planning services including grading, drainage, utility design, and land development from concept to completion.'
    },
    {
      icon: '🏢',
      title: 'Construction Management',
      description: 'Professional project management ensuring quality, budget adherence, and timely completion of construction projects of all scales.'
    },
    {
      icon: '✅',
      title: 'Quality Control & Inspection',
      description: 'Thorough quality assurance and inspection services to ensure compliance with building codes, specifications, and industry standards.'
    },
    {
      icon: '📊',
      title: 'Feasibility Studies',
      description: 'Detailed feasibility analysis and cost estimation for proposed projects, helping clients make informed decisions.'
    },
    {
      icon: '🔧',
      title: 'Renovation & Retrofitting',
      description: 'Expert services for building renovation, structural strengthening, and seismic retrofitting of existing structures.'
    }
  ];

  return (
    <section id="services" className="section services">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">
          Comprehensive civil engineering solutions tailored to meet your project needs
        </p>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>

        <div className="services-cta">
          <h3>Need a Custom Solution?</h3>
          <p>We provide tailored engineering services to meet your specific requirements</p>
          <button 
            className="btn btn-secondary"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Discuss Your Project
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;

