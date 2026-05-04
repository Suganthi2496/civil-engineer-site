import React, { useState } from 'react';
import './Projects.css';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Residential Complex',
      category: 'residential',
      description: '5-story residential building with 40 apartments, complete structural design and construction management.',
      area: '15,000 sq.ft',
      status: 'Completed'
    },
    {
      id: 2,
      title: 'Commercial Plaza',
      category: 'commercial',
      description: 'Modern commercial plaza with retail spaces, offices, and parking facilities.',
      area: '25,000 sq.ft',
      status: 'Completed'
    },
    {
      id: 3,
      title: 'Industrial Warehouse',
      category: 'industrial',
      description: 'Large-scale warehouse facility with advanced structural systems and logistics planning.',
      area: '50,000 sq.ft',
      status: 'Completed'
    },
    {
      id: 4,
      title: 'Highway Bridge',
      category: 'infrastructure',
      description: 'Reinforced concrete bridge design and construction supervision for highway project.',
      area: '200m span',
      status: 'Completed'
    },
    {
      id: 5,
      title: 'Educational Institute',
      category: 'commercial',
      description: 'Multi-story educational building with modern amenities and sustainable design features.',
      area: '30,000 sq.ft',
      status: 'Ongoing'
    },
    {
      id: 6,
      title: 'Villa Development',
      category: 'residential',
      description: 'Luxury villa project with 10 independent units, complete site development and utilities.',
      area: '20,000 sq.ft',
      status: 'Completed'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'residential', label: 'Residential' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'industrial', label: 'Industrial' },
    { id: 'infrastructure', label: 'Infrastructure' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">Our Projects</h2>
        <p className="section-subtitle">
          Showcasing our expertise across diverse civil engineering projects
        </p>

        <div className="project-filters">
          {filters.map(filter => (
            <button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <div className="project-overlay">
                  <span className={`project-status ${project.status.toLowerCase()}`}>
                    {project.status}
                  </span>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p className="project-category">{project.category.toUpperCase()}</p>
                <p className="project-description">{project.description}</p>
                <div className="project-meta">
                  <span className="project-area">📐 {project.area}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="no-projects">
            <p>No projects found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;

