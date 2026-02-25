import React, { useEffect, useRef, useState } from 'react';
import { PERSONAL_INFO, EXPERIENCE, EDUCATION, SKILLS } from '../utils/constants';
import { aboutAnimations } from '../animations/gsapAnimations';
import { AboutScene, ThreeCanvas } from '../animations/threeScenes.jsx';
import { User, MapPin, Calendar, Award, Book, Briefcase, Code } from 'lucide-react';

const About = () => {
  const aboutRef = useRef(null);
  const [activeTab, setActiveTab] = useState('experience');

  useEffect(() => {
    aboutAnimations();
  }, []);

  const TimelineItem = ({ item, index }) => (
    <div className="timeline-item relative flex items-center mb-8 opacity-0">
      <div className="absolute left-0 w-4 h-4 bg-neon-purple rounded-full z-10"></div>
      <div className="absolute left-2 w-0.5 h-full bg-gradient-to-b from-neon-purple to-transparent"></div>
      <div className="ml-8 glass p-6 rounded-lg border border-gray-700 hover:border-neon-purple/50 transition-all duration-300">
        <div className="flex items-center gap-2 mb-2">
          <h3 className="text-xl font-poppins font-semibold text-white">{item.title}</h3>
          {item.company && <Briefcase size={16} className="text-neon-purple" />}
          {item.degree && <Book size={16} className="text-neon-blue" />}
        </div>
        <p className="text-gray-400 mb-1">{item.company || item.institution}</p>
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
          <div className="flex items-center gap-1">
            <MapPin size={12} />
            <span>{item.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar size={12} />
            <span>{item.period}</span>
          </div>
        </div>
        <p className="text-gray-300 mb-3">{item.description}</p>
        {item.achievements && (
          <ul className="space-y-1">
            {item.achievements.map((achievement, idx) => (
              <li key={idx} className="text-gray-400 text-sm flex items-start gap-2">
                <span className="text-neon-purple mt-1">▸</span>
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );

  const SkillBadge = ({ skill, index }) => (
    <div
      key={skill.name}
      className="skill-badge floating-element glass px-4 py-2 rounded-full border border-gray-700 hover:border-neon-purple/50 transition-all duration-300 cursor-pointer"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex items-center gap-2">
        <Code size={14} className="text-neon-purple" />
        <span className="text-white text-sm font-medium">{skill.name}</span>
        <span className="text-neon-cyan text-xs">{skill.level}%</span>
      </div>
    </div>
  );

  return (
    <section
      ref={aboutRef}
      id="about"
      className="relative min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-dark-bg to-dark-bg/95"
    >
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-30">
        <ThreeCanvas cameraPosition={[0, 0, 6]}>
          <AboutScene />
        </ThreeCanvas>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-poppins font-bold mb-4">
            <span className="bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Passionate Frontend Developer with expertise in building modern, responsive web applications
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Profile Card */}
          <div className="profile-card glass p-8 rounded-2xl border border-gray-700 hover:border-neon-purple/50 transition-all duration-300">
            <div className="flex flex-col items-center text-center">
              {/* Profile Image Placeholder */}
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-neon-purple to-neon-blue p-1 mb-6">
                <div className="w-full h-full rounded-full bg-dark-bg flex items-center justify-center">
                  <User size={48} className="text-neon-purple" />
                </div>
              </div>

              <h3 className="text-2xl font-poppins font-semibold text-white mb-2">
                {PERSONAL_INFO.name}
              </h3>
              <p className="text-neon-purple font-medium mb-4">{PERSONAL_INFO.role}</p>
              
              <div className="space-y-2 text-gray-400 mb-6">
                <div className="flex items-center justify-center gap-2">
                  <MapPin size={16} className="text-neon-blue" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Calendar size={16} className="text-neon-cyan" />
                  <span>{PERSONAL_INFO.experience} experience</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Award size={16} className="text-neon-pink" />
                  <span>Available for opportunities</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 justify-center">
                <span className="px-3 py-1 rounded-full bg-neon-purple/20 text-neon-purple text-xs border border-neon-purple/30">
                  React
                </span>
                <span className="px-3 py-1 rounded-full bg-neon-blue/20 text-neon-blue text-xs border border-neon-blue/30">
                  JavaScript
                </span>
                <span className="px-3 py-1 rounded-full bg-neon-cyan/20 text-neon-cyan text-xs border border-neon-cyan/30">
                  Tailwind CSS
                </span>
                <span className="px-3 py-1 rounded-full bg-neon-pink/20 text-neon-pink text-xs border border-neon-pink/30">
                  GSAP
                </span>
              </div>
            </div>
          </div>

          {/* Timeline Section */}
          <div>
            {/* Tab Navigation */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={() => setActiveTab('experience')}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeTab === 'experience'
                    ? 'bg-gradient-to-r from-neon-purple to-neon-blue text-white'
                    : 'glass text-gray-400 hover:text-white border border-gray-700'
                }`}
              >
                Experience
              </button>
              <button
                onClick={() => setActiveTab('education')}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeTab === 'education'
                    ? 'bg-gradient-to-r from-neon-purple to-neon-blue text-white'
                    : 'glass text-gray-400 hover:text-white border border-gray-700'
                }`}
              >
                Education
              </button>
            </div>

            {/* Timeline Content */}
            <div className="space-y-8">
              {activeTab === 'experience' && EXPERIENCE.map((item, index) => (
                <TimelineItem key={item.id} item={item} index={index} />
              ))}
              {activeTab === 'education' && EDUCATION.map((item, index) => (
                <TimelineItem key={item.id} item={item} index={index} />
              ))}
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-poppins font-semibold text-white mb-8 text-center">
            Technical Skills
          </h3>
          
          <div className="space-y-8">
            {/* Frontend Skills */}
            <div>
              <h4 className="text-lg font-medium text-neon-purple mb-4">Frontend</h4>
              <div className="flex flex-wrap gap-3">
                {SKILLS.frontend.map((skill, index) => (
                  <SkillBadge key={skill.name} skill={skill} index={index} />
                ))}
              </div>
            </div>

            {/* Tools */}
            <div>
              <h4 className="text-lg font-medium text-neon-blue mb-4">Tools</h4>
              <div className="flex flex-wrap gap-3">
                {SKILLS.tools.map((skill, index) => (
                  <SkillBadge key={skill.name} skill={skill} index={index + SKILLS.frontend.length} />
                ))}
              </div>
            </div>

            {/* Learning */}
            <div>
              <h4 className="text-lg font-medium text-neon-cyan mb-4">Currently Learning</h4>
              <div className="flex flex-wrap gap-3">
                {SKILLS.learning.map((skill, index) => (
                  <SkillBadge key={skill.name} skill={skill} index={index + SKILLS.frontend.length + SKILLS.tools.length} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
