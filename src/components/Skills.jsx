import React, { useEffect, useRef, useState } from 'react';
import { SKILLS } from '../utils/constants';
import { Code, Zap, TrendingUp, BookOpen, Award, CheckCircle } from 'lucide-react';

const Skills = () => {
  const skillsRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [animatedSkills, setAnimatedSkills] = useState(new Set());

  const allSkills = [...SKILLS.frontend, ...SKILLS.tools, ...SKILLS.learning];
  const currentSkills = selectedCategory === 'all' 
    ? allSkills 
    : SKILLS[selectedCategory] || [];

  useEffect(() => {
    // Remove opacity-0 from all elements after page load
    setTimeout(() => {
      // Handle section header
      const sectionHeader = skillsRef.current?.querySelector('.animate-on-scroll');
      if (sectionHeader) {
        sectionHeader.classList.remove('opacity-0');
        sectionHeader.classList.add('animate-fadeInUp');
      }
      
      // Handle category tabs
      const tabs = skillsRef.current?.querySelectorAll('.animate-on-scroll.opacity-0');
      tabs?.forEach((tab, index) => {
        setTimeout(() => {
          tab.classList.remove('opacity-0');
          tab.classList.add('animate-fadeInUp');
        }, index * 100);
      });
      
      // Handle skill items with progress bars
      const skillItems = skillsRef.current?.querySelectorAll('.skill-item');
      skillItems?.forEach((item, index) => {
        setTimeout(() => {
          item.classList.remove('opacity-0');
          item.classList.add('animate-fadeInUp');
          item.style.transform = 'translateY(0px)';
          
          // Animate progress bar
          const progressBar = item.querySelector('.skill-progress');
          if (progressBar && progressBar.dataset.width) {
            // Force reflow to ensure animation works
            progressBar.style.width = '0%';
            progressBar.offsetHeight; // Trigger reflow
            progressBar.style.width = progressBar.dataset.width;
          }
          
          // Animate percentage counter
          const percentage = item.querySelector('.skill-percentage');
          if (percentage && percentage.dataset.target) {
            const target = parseInt(percentage.dataset.target);
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              percentage.textContent = Math.round(current) + '%';
            }, 30);
          }
        }, 200 + index * 100);
      });
    }, 100);
    
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animatedSkills.has(entry.target.dataset.skill)) {
            setAnimatedSkills(prev => new Set([...prev, entry.target.dataset.skill]));
            
            // Animate progress bar on scroll
            const progressBar = entry.target.querySelector('.skill-progress');
            if (progressBar && progressBar.dataset.width) {
              progressBar.style.width = progressBar.dataset.width;
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    const skillItems = skillsRef.current?.querySelectorAll('.skill-item');
    skillItems?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [currentSkills, animatedSkills]);

  // Handle category changes - re-animate new skill items
  useEffect(() => {
    setTimeout(() => {
      const skillItems = skillsRef.current?.querySelectorAll('.skill-item');
      skillItems?.forEach((item, index) => {
        // Reset animation state
        item.classList.add('opacity-0');
        item.classList.remove('animate-fadeInUp');
        
        // Reset progress bar
        const progressBar = item.querySelector('.skill-progress');
        if (progressBar && progressBar.dataset.width) {
          progressBar.style.width = '0%';
        }
        
        // Reset percentage
        const percentage = item.querySelector('.skill-percentage');
        if (percentage) {
          percentage.textContent = '0%';
        }
        
        // Re-animate after a short delay
        setTimeout(() => {
          item.classList.remove('opacity-0');
          item.classList.add('animate-fadeInUp');
          item.style.transform = 'translateY(0px)';
          
          // Animate progress bar
          if (progressBar && progressBar.dataset.width) {
            progressBar.offsetHeight; // Trigger reflow
            progressBar.style.width = progressBar.dataset.width;
          }
          
          // Animate percentage counter
          if (percentage && percentage.dataset.target) {
            const target = parseInt(percentage.dataset.target);
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              percentage.textContent = Math.round(current) + '%';
            }, 30);
          }
        }, 100 + index * 50);
      });
    }, 50);
  }, [selectedCategory]);

  // Animate CategoryCard progress bars and skill distribution
  useEffect(() => {
    setTimeout(() => {
      // Animate CategoryCard progress bars
      const categoryProgressBars = skillsRef.current?.querySelectorAll('.card .space-y-3 .h-full');
      categoryProgressBars?.forEach((bar, index) => {
        const targetWidth = bar.style.width;
        bar.style.width = '0%';
        
        setTimeout(() => {
          bar.style.transition = 'width 1s ease-out';
          bar.style.width = targetWidth;
        }, index * 100);
      });

      // Animate skill distribution progress bars
      const distributionBars = skillsRef.current?.querySelectorAll('.skill-bar .skill-progress');
      distributionBars?.forEach((bar, index) => {
        // Store the target width as a data attribute since style gets overwritten
        const targetWidth = bar.style.width || bar.getAttribute('data-target-width');
        if (!bar.getAttribute('data-target-width')) {
          bar.setAttribute('data-target-width', targetWidth);
        }
        
        bar.style.width = '0%';
        
        setTimeout(() => {
          bar.style.transition = 'width 1s ease-out';
          bar.style.width = bar.getAttribute('data-target-width');
        }, index * 100);
      });

      // Animate learning progress bars
      const learningBars = skillsRef.current?.querySelectorAll('.learning-progress-bar');
      learningBars?.forEach((bar, index) => {
        const targetWidth = bar.style.width || bar.getAttribute('data-target-width');
        if (!bar.getAttribute('data-target-width')) {
          bar.setAttribute('data-target-width', targetWidth);
        }
        
        bar.style.width = '0%';
        
        setTimeout(() => {
          bar.style.transition = 'width 1s ease-out';
          bar.style.width = bar.getAttribute('data-target-width');
        }, index * 100);
      });
    }, 200);
  }, [currentSkills]);

  const SkillBar = ({ skill, index }) => (
    <div
      className="skill-item opacity-0 transition-all duration-600"
      data-skill={skill.name}
      style={{ 
        transitionDelay: `${index * 0.1}s`,
        transform: 'translateY(20px)'
      }}
    >
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Code size={16} style={{ color: 'var(--color-accent-fg)' }} />
            <span className="font-medium" style={{ color: 'var(--color-header-text)' }}>
              {skill.name}
            </span>
          </div>
          <span 
            className="skill-percentage font-semibold" 
            style={{ color: 'var(--color-accent-fg)' }}
            data-target={skill.level}
          >
            0%
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="skill-bar">
          <div
            className="skill-progress"
            data-width={`${skill.level}%`}
            style={{ 
              width: '0%',
              transition: 'width 1s ease-out'
            }}
          />
        </div>

        {/* Skill Level Indicator */}
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-muted">
            {skill.level >= 80 && 'Expert'}
            {skill.level >= 60 && skill.level < 80 && 'Advanced'}
            {skill.level >= 40 && skill.level < 60 && 'Intermediate'}
            {skill.level < 40 && 'Learning'}
          </span>
          <span className="text-xs text-muted">{skill.category}</span>
        </div>
      </div>
    </div>
  );

  const CategoryCard = ({ category, data, icon: Icon, color }) => (
    <div className="card hover-lift">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg" style={{ 
          background: `var(--color-${color}-emphasis)20`,
          border: `1px solid var(--color-${color}-emphasis)30`
        }}>
          <Icon size={20} style={{ color: `var(--color-${color}-emphasis)` }} />
        </div>
        <div>
          <h3 className="text-lg font-semibold" style={{ color: 'var(--color-header-text)' }}>
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </h3>
          <p className="text-sm text-muted">{data.length} technologies</p>
        </div>
      </div>
      
      <div className="space-y-3">
        {data.slice(0, 4).map((skill, index) => (
          <div key={skill.name} className="flex items-center justify-between">
            <span className="text-sm" style={{ color: 'var(--color-fg-default)' }}>
              {skill.name}
            </span>
            <div className="flex items-center gap-2">
              <div className="w-12 h-1 rounded-full overflow-hidden" style={{ background: 'var(--color-neutral-muted)' }}>
                <div
                  className="h-full rounded-full"
                  style={{ 
                    width: `${skill.level}%`,
                    background: `linear-gradient(90deg, var(--color-${color}-fg), var(--color-${color}-emphasis))`
                  }}
                />
              </div>
              <span className="text-xs text-muted w-8 text-right">{skill.level}%</span>
            </div>
          </div>
        ))}
      </div>
      
      {data.length > 4 && (
        <div className="mt-4 pt-3 border-t" style={{ borderColor: 'var(--color-border-default)' }}>
          <span className="text-sm link">
            +{data.length - 4} more skills
          </span>
        </div>
      )}
    </div>
  );

  return (
    <section
      ref={skillsRef}
      id="skills"
      className="section relative overflow-hidden space-background"
    >
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="animate-on-scroll opacity-0">
            <h2 className="section-title mb-4">
              Technical Skills
            </h2>
            <p className="section-subtitle mx-auto">
              My technical expertise and proficiency levels across different technologies and tools.
              Each skill represents hands-on experience in real-world projects.
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['all', 'frontend', 'tools', 'learning'].map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`btn transition-all duration-200 animate-on-scroll opacity-0 ${
                selectedCategory === category
                  ? 'btn-primary'
                  : ''
              }`}
              style={{ animationDelay: `${category === 'all' ? '0.1' : category === 'frontend' ? '0.2' : category === 'tools' ? '0.3' : '0.4'}s` }}
            >
              {category === 'all' && 'All Skills'}
              {category === 'frontend' && 'Frontend'}
              {category === 'tools' && 'Tools'}
              {category === 'learning' && 'Learning'}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Skills List */}
          <div>
            <div className="card">
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--color-header-text)' }}>
                  {selectedCategory === 'all' && 'All Technologies'}
                  {selectedCategory === 'frontend' && 'Frontend Development'}
                  {selectedCategory === 'tools' && 'Development Tools'}
                  {selectedCategory === 'learning' && 'Currently Learning'}
                </h3>
                <p className="text-muted">
                  {selectedCategory === 'all' && 'Complete overview of my technical skills'}
                  {selectedCategory === 'frontend' && 'Core frontend technologies and frameworks'}
                  {selectedCategory === 'tools' && 'Development tools and platforms'}
                  {selectedCategory === 'learning' && 'Technologies I\'m currently learning'}
                </p>
              </div>
              
              <div className="space-y-1">
                {currentSkills.map((skill, index) => (
                  <SkillBar key={skill.name} skill={skill} index={index} />
                ))}
              </div>
            </div>
          </div>

          {/* Skills Overview */}
          <div className="space-y-6">
            {/* Average Proficiency */}
            <div className="card">
              <h4 className="text-lg font-semibold mb-4" style={{ color: 'var(--color-header-text)' }}>
                Proficiency Overview
              </h4>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2" style={{ color: 'var(--color-accent-fg)' }}>
                    {currentSkills.length}
                  </div>
                  <div className="text-sm text-muted">Total Skills</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2" style={{ color: 'var(--color-success-fg)' }}>
                    {Math.round(currentSkills.reduce((acc, skill) => acc + skill.level, 0) / currentSkills.length)}%
                  </div>
                  <div className="text-sm text-muted">Average Level</div>
                </div>
              </div>
              
              {/* Overall Progress */}
              <div className="mt-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted">Overall Proficiency</span>
                  <span style={{ color: 'var(--color-accent-fg)' }}>
                    {Math.round(currentSkills.reduce((acc, skill) => acc + skill.level, 0) / currentSkills.length)}%
                  </span>
                </div>
                <div className="skill-bar">
                  <div
                    className="skill-progress"
                    data-target-width={`${Math.round(currentSkills.reduce((acc, skill) => acc + skill.level, 0) / currentSkills.length)}%`}
                    style={{ 
                      width: `${Math.round(currentSkills.reduce((acc, skill) => acc + skill.level, 0) / currentSkills.length)}%`
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Skill Distribution */}
            <div className="card">
              <h4 className="text-lg font-semibold mb-4" style={{ color: 'var(--color-header-text)' }}>
                Skill Distribution
              </h4>
              <div className="space-y-3">
                {Object.entries(SKILLS).map(([category, skills]) => {
                  const percentage = Math.round((skills.length / allSkills.length) * 100);
                  return (
                    <div key={category}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="capitalize" style={{ color: 'var(--color-fg-default)' }}>
                          {category}
                        </span>
                        <span className="text-muted">{skills.length} skills</span>
                      </div>
                      <div className="skill-bar">
                        <div
                          className="skill-progress"
                          data-target-width={`${percentage}%`}
                          style={{ 
                            width: `${percentage}%`,
                            background: category === 'frontend' 
                              ? 'linear-gradient(90deg, var(--color-accent-fg), var(--color-accent-emphasis))'
                              : category === 'tools'
                              ? 'linear-gradient(90deg, var(--color-success-fg), var(--color-success-emphasis))'
                              : 'linear-gradient(90deg, var(--color-attention-fg), var(--color-attention-emphasis))'
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Learning Status */}
            <div className="card">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp size={20} style={{ color: 'var(--color-success-fg)' }} />
                <h4 className="text-lg font-semibold" style={{ color: 'var(--color-header-text)' }}>
                  Learning Progress
                </h4>
              </div>
              <div className="space-y-3">
                {SKILLS.learning.map((skill) => (
                  <div key={skill.name} className="flex items-center justify-between p-3 rounded-lg" style={{ background: 'var(--color-canvas-default)', border: '1px solid var(--color-border-default)' }}>
                    <div className="flex items-center gap-2">
                      <BookOpen size={16} style={{ color: 'var(--color-attention-fg)' }} />
                      <span className="text-sm font-medium" style={{ color: 'var(--color-fg-default)' }}>
                        {skill.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1 rounded-full overflow-hidden" style={{ background: 'var(--color-neutral-muted)' }}>
                        <div
                          className="h-full rounded-full learning-progress-bar"
                          data-target-width={`${skill.level}%`}
                          style={{ 
                            width: `${skill.level}%`,
                            background: 'linear-gradient(90deg, var(--color-attention-fg), var(--color-sponsors-fg))'
                          }}
                        />
                      </div>
                      <span className="text-xs text-muted">{skill.level}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Category Overview Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <CategoryCard
            category="frontend"
            data={SKILLS.frontend}
            icon={Code}
            color="accent"
          />
          <CategoryCard
            category="tools"
            data={SKILLS.tools}
            icon={Zap}
            color="success"
          />
          <CategoryCard
            category="learning"
            data={SKILLS.learning}
            icon={BookOpen}
            color="attention"
          />
        </div>

        {/* Achievement Section */}
        <div className="mt-16">
          <div className="card">
            <div className="flex items-center gap-3 mb-6">
              <Award size={24} style={{ color: 'var(--color-sponsors-fg)' }} />
              <h3 className="text-2xl font-semibold" style={{ color: 'var(--color-header-text)' }}>
                Technical Achievements
              </h3>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--color-accent-fg)' }}>
                  {allSkills.length}
                </div>
                <div className="text-sm text-muted">Total Technologies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--color-success-fg)' }}>
                  {allSkills.filter(s => s.level >= 80).length}
                </div>
                <div className="text-sm text-muted">Expert Level</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--color-attention-fg)' }}>
                  {Math.round(allSkills.reduce((acc, skill) => acc + skill.level, 0) / allSkills.length)}%
                </div>
                <div className="text-sm text-muted">Average Proficiency</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2" style={{ color: 'var(--color-sponsors-fg)' }}>
                  {SKILLS.learning.length}
                </div>
                <div className="text-sm text-muted">Currently Learning</div>
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-8 pt-8 border-t" style={{ borderColor: 'var(--color-border-default)' }}>
              <h4 className="text-lg font-semibold mb-4" style={{ color: 'var(--color-header-text)' }}>
                Continuous Learning
              </h4>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: 'var(--color-canvas-default)', border: '1px solid var(--color-border-default)' }}>
                  <CheckCircle size={16} style={{ color: 'var(--color-success-fg)' }} />
                  <span className="text-sm">React Best Practices</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: 'var(--color-canvas-default)', border: '1px solid var(--color-border-default)' }}>
                  <CheckCircle size={16} style={{ color: 'var(--color-success-fg)' }} />
                  <span className="text-sm">Modern JavaScript</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: 'var(--color-canvas-default)', border: '1px solid var(--color-border-default)' }}>
                  <CheckCircle size={16} style={{ color: 'var(--color-success-fg)' }} />
                  <span className="text-sm">Responsive Design</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: 'var(--color-canvas-default)', border: '1px solid var(--color-border-default)' }}>
                  <CheckCircle size={16} style={{ color: 'var(--color-success-fg)' }} />
                  <span className="text-sm">Performance Optimization</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
