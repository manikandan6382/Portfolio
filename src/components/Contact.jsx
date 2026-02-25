import React, { useEffect, useRef, useState } from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../utils/constants';
import { Mail, Phone, MapPin, Send, Github, Linkedin, MessageSquare, CheckCircle, ExternalLink } from 'lucide-react';

const Contact = () => {
  const contactRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    // Remove opacity-0 from all animate-on-scroll elements after page load
    setTimeout(() => {
      const elements = contactRef.current?.querySelectorAll('.animate-on-scroll');
      elements?.forEach((el) => {
        el.classList.remove('opacity-0');
        el.classList.add('animate-fadeInUp');
      });
    }, 100);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      
      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus(null), 3000);
    }, 2000);
  };

  const SocialLink = ({ link, index }) => (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="social-link animate-on-scroll opacity-0"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <link.icon size={20} />
      <span>{link.name}</span>
      <ExternalLink size={14} />
    </a>
  );

  return (
    <section
      ref={contactRef}
      id="contact"
      className="section"
      style={{ background: 'var(--color-canvas-default)' }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="animate-on-scroll opacity-0">
            <h2 className="section-title mb-4">
              Get In Touch
            </h2>
            <p className="section-subtitle mx-auto">
              Let's discuss your next project or opportunity. I'm always open to hearing about new ideas and challenges.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="animate-on-scroll opacity-0">
            <div className="card">
              <div className="flex items-center gap-3 mb-6">
                <MessageSquare size={24} style={{ color: 'var(--color-accent-fg)' }} />
                <h3 className="text-2xl font-semibold" style={{ color: 'var(--color-header-text)' }}>
                  Send Message
                </h3>
              </div>

              {submitStatus === 'success' && (
                <div className="mb-6 p-4 rounded-lg" style={{ 
                  background: 'var(--color-success-muted)',
                  border: '1px solid var(--color-success-emphasis)',
                  color: 'var(--color-success-fg)'
                }}>
                  <div className="flex items-center gap-3">
                    <CheckCircle size={20} />
                    <p>Message sent successfully!</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2" style={{ color: 'var(--color-fg-default)' }}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: 'var(--color-fg-default)' }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2" style={{ color: 'var(--color-fg-default)' }}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="form-input resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary w-full flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Personal Info */}
            <div className="card animate-on-scroll opacity-0" style={{ animationDelay: '0.1s' }}>
              <h3 className="text-xl font-semibold mb-6" style={{ color: 'var(--color-header-text)' }}>
                Contact Information
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg" style={{ 
                    background: 'var(--color-accent-emphasis)',
                    border: '1px solid var(--color-accent-muted)'
                  }}>
                    <Mail size={20} style={{ color: 'var(--color-accent-fg)' }} />
                  </div>
                  <div>
                    <p className="text-sm text-muted">Email</p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="link font-medium"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg" style={{ 
                    background: 'var(--color-success-emphasis)',
                    border: '1px solid var(--color-success-muted)'
                  }}>
                    <Phone size={20} style={{ color: 'var(--color-success-fg)' }} />
                  </div>
                  <div>
                    <p className="text-sm text-muted">Phone</p>
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      className="link font-medium"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg" style={{ 
                    background: 'var(--color-attention-emphasis)',
                    border: '1px solid var(--color-attention-muted)'
                  }}>
                    <MapPin size={20} style={{ color: 'var(--color-attention-fg)' }} />
                  </div>
                  <div>
                    <p className="text-sm text-muted">Location</p>
                    <p className="font-medium" style={{ color: 'var(--color-fg-default)' }}>
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="card animate-on-scroll opacity-0" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-xl font-semibold mb-6" style={{ color: 'var(--color-header-text)' }}>
                Connect With Me
              </h3>
              
              <div className="grid grid-cols-2 gap-3">
                {SOCIAL_LINKS.map((link, index) => (
                  <SocialLink key={link.name} link={link} index={index} />
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="card animate-on-scroll opacity-0" style={{ animationDelay: '0.3s' }}>
              <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--color-header-text)' }}>
                Current Status
              </h3>
              
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full" style={{ 
                  backgroundColor: 'var(--color-success-fg)',
                  animation: 'pulse 2s infinite'
                }}></div>
                <span style={{ color: 'var(--color-success-fg)' }} className="font-medium">
                  Available for opportunities
                </span>
              </div>
              
              <p className="text-muted text-sm mb-4">
                I'm actively looking for full-time Frontend Developer roles where I can contribute my skills and continue growing.
              </p>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Preferred Location:</span>
                  <span style={{ color: 'var(--color-fg-default)' }}>Remote / Bangalore / Chennai</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Response Time:</span>
                  <span style={{ color: 'var(--color-fg-default)' }}>Within 24 hours</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Open to:</span>
                  <span style={{ color: 'var(--color-fg-default)' }}>Full-time opportunities</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <div className="card animate-on-scroll opacity-0" style={{ animationDelay: '0.4s' }}>
            <p className="text-muted mb-2">
              © 2024 {PERSONAL_INFO.name}. All rights reserved.
            </p>
            <p className="text-sm text-muted">
              Built with React, Tailwind CSS, and modern web technologies
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
