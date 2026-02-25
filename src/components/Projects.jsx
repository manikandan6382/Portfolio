import React, { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../utils/constants';
import { ExternalLink, Github, Filter, Code, Globe, Star } from 'lucide-react';

const Projects = () => {
  const projectsRef = useRef(null);
  const [filter, setFilter] = useState('all');
  const [filteredProjects, setFilteredProjects] = useState(PROJECTS);
  const [visibleProjects, setVisibleProjects] = useState([]);

  useEffect(() => {
    const filtered = filter === 'all' 
      ? PROJECTS 
      : PROJECTS.filter(project => 
          project.tech.some(tech => tech.toLowerCase().includes(filter.toLowerCase()))
        );
    setFilteredProjects(filtered);
    setVisibleProjects(filtered);
    
    // Remove opacity-0 from all animate-on-scroll elements after page load
    setTimeout(() => {
      // Handle section header
      const sectionHeader = projectsRef.current?.querySelector('.animate-on-scroll');
      if (sectionHeader) {
        sectionHeader.classList.remove('opacity-0');
        sectionHeader.classList.add('animate-fadeInUp');
      }
      
      // Handle project cards
      const cards = projectsRef.current?.querySelectorAll('.project-card-animate');
      cards?.forEach((card) => {
        card.classList.remove('opacity-0');
        card.classList.add('animate-fadeInUp');
      });
    }, 100);
  }, [filter]);

  useEffect(() => {
    // Intersection Observer for staggered animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.remove('opacity-0');
              entry.target.classList.add('animate-fadeInUp');
            }, Array.from(entry.target.parentNode.children).indexOf(entry.target) * 100);
          }
        });
      },
      { threshold: 0.1 }
    );

    const projectCards = projectsRef.current?.querySelectorAll('.project-card-animate');
    projectCards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [filteredProjects]);

  const ProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div
      className="project-card-animate project-card opacity-0"
      style={{ 
        animationDelay: `${index * 0.1}s`,
        transform: `perspective(1000px) rotateY(${mousePosition.x}deg) rotateX(${mousePosition.y}deg) translateZ(${isHovered ? '20px' : '0px'})`,
        transition: 'transform 0.3s ease-out, box-shadow 0.3s ease-out'
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* 3D Glow Effect */}
      <div 
        className="absolute inset-0 rounded-lg opacity-0"
        style={{
          background: isHovered 
            ? 'linear-gradient(135deg, var(--color-accent-fg)20, var(--color-sponsors-fg)20)' 
            : 'transparent',
          transition: 'opacity 0.3s ease-out',
          transform: 'translateZ(-1px)'
        }}
      />
      
      {/* Project Header */}
      <div className="flex items-start justify-between mb-4" style={{ transform: 'translateZ(10px)' }}>
        <div>
          <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--color-header-text)' }}>
            {project.title}
          </h3>
          {project.featured && (
            <div className="flex items-center gap-2 mb-2">
              <Star size={16} style={{ color: 'var(--color-attention-fg)' }} />
              <span className="text-sm font-medium" style={{ color: 'var(--color-attention-fg)' }}>
                Featured Project
              </span>
            </div>
          )}
        </div>
        <div className="flex gap-2">
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm hover-glow"
              title="View Live Demo"
              style={{ transform: 'translateZ(15px)' }}
            >
              <Globe size={16} />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm hover-glow"
              title="View Source Code"
              style={{ transform: 'translateZ(15px)' }}
            >
              <Github size={16} />
            </a>
          )}
        </div>
      </div>

      {/* Project Description */}
      <p className="text-muted mb-4 leading-relaxed" style={{ transform: 'translateZ(5px)' }}>
        {project.description}
      </p>

      {/* Tech Stack */}
      <div className="mb-4" style={{ transform: 'translateZ(5px)' }}>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech, idx) => (
            <span
              key={idx}
              className="tech-badge"
              style={{
                transform: `translateZ(${isHovered ? '8px' : '0px'})`,
                transition: 'transform 0.3s ease-out'
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Project Stats */}
      <div 
        className="flex items-center justify-between pt-4 border-t" 
        style={{ 
          borderColor: 'var(--color-border-default)',
          transform: 'translateZ(10px)'
        }}
      >
        <div className="flex items-center gap-4 text-sm text-muted">
          <div className="flex items-center gap-1">
            <Globe size={14} />
            <span>Live Demo</span>
          </div>
          {project.github && (
            <div className="flex items-center gap-1">
              <Github size={14} />
              <span>Source</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--color-success-fg)' }}></div>
          <span className="text-xs text-muted">Completed</span>
        </div>
      </div>

      {/* Floating Particles on Hover */}
      {isHovered && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-lg">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full"
              style={{
                backgroundColor: 'var(--color-accent-fg)',
                left: `${20 + i * 30}%`,
                top: `${20 + i * 20}%`,
                animation: `float ${2 + i * 0.5}s ease-in-out infinite`,
                animationDelay: `${i * 0.2}s`
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

  const FilterButton = ({ value, label, count }) => (
    <button
      onClick={() => setFilter(value)}
      className={`btn transition-all duration-200 ${
        filter === value
          ? 'btn-primary'
          : ''
      }`}
    >
      <span>{label}</span>
      {count > 0 && (
        <span className="ml-2 px-2 py-0.5 rounded-full text-xs" style={{ 
          background: 'var(--color-neutral-muted)',
          color: 'var(--color-fg-muted)' 
        }}>
          {count}
        </span>
      )}
    </button>
  );

  // Count projects per filter
  const filterCounts = {
    all: PROJECTS.length,
    react: PROJECTS.filter(p => p.tech.some(t => t.toLowerCase().includes('react'))).length,
    javascript: PROJECTS.filter(p => p.tech.some(t => t.toLowerCase().includes('javascript'))).length,
    html: PROJECTS.filter(p => p.tech.some(t => t.toLowerCase().includes('html'))).length,
    css: PROJECTS.filter(p => p.tech.some(t => t.toLowerCase().includes('css'))).length,
  };

  return (
    <section
      ref={projectsRef}
      id="projects"
      className="section"
      style={{ background: 'var(--color-canvas-default)' }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="animate-on-scroll opacity-0">
            <h2 className="section-title mb-4">
              Projects
            </h2>
            <p className="section-subtitle mx-auto">
              Explore my recent work and side projects. Each project represents a unique challenge 
              and learning opportunity in frontend development.
            </p>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <FilterButton value="all" label="All Projects" count={filterCounts.all} />
          <FilterButton value="react" label="React" count={filterCounts.react} />
          <FilterButton value="javascript" label="JavaScript" count={filterCounts.javascript} />
          <FilterButton value="html" label="HTML" count={filterCounts.html} />
          <FilterButton value="css" label="CSS" count={filterCounts.css} />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6" style={{ background: 'var(--color-canvas-subtle)', border: '2px solid var(--color-border-default)' }}>
              <Filter size={32} style={{ color: 'var(--color-fg-muted)' }} />
            </div>
            <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--color-header-text)' }}>
              No projects found
            </h3>
            <p className="text-muted mb-6">
              Try adjusting your filters to see more projects
            </p>
            <button
              onClick={() => setFilter('all')}
              className="btn btn-primary"
            >
              Show All Projects
            </button>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="card hover-lift max-w-2xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <Code className="mr-3" size={24} style={{ color: 'var(--color-accent-fg)' }} />
              <h3 className="text-2xl font-semibold" style={{ color: 'var(--color-header-text)' }}>
                Interested in collaborating?
              </h3>
            </div>
            <p className="text-muted mb-6">
              I'm always open to discussing new opportunities and interesting projects. 
              Whether you have a question or just want to say hi, feel free to reach out!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="btn btn-primary"
              >
                Get In Touch
                <ExternalLink size={16} className="ml-2" />
              </a>
              <a
                href="https://github.com/manikandan6382"
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                <Github size={16} className="mr-2" />
                GitHub Profile
              </a>
            </div>
          </div>
        </div>

        {/* Project Stats */}
        <div className="mt-16">
          <div className="card">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--color-accent-fg)' }}>
                  {PROJECTS.length}
                </div>
                <div className="text-sm text-muted">Total Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--color-success-fg)' }}>
                  {PROJECTS.filter(p => p.featured).length}
                </div>
                <div className="text-sm text-muted">Featured</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--color-attention-fg)' }}>
                  {PROJECTS.filter(p => p.liveDemo).length}
                </div>
                <div className="text-sm text-muted">Live Demos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--color-sponsors-fg)' }}>
                  {PROJECTS.filter(p => p.github).length}
                </div>
                <div className="text-sm text-muted">Open Source</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
