import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Hero section animations
export const heroAnimations = () => {
  // Floating name animation
  gsap.fromTo('.hero-name', 
    {
      y: 100,
      opacity: 0,
      scale: 0.8
    },
    {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 1.5,
      ease: 'power3.out',
      delay: 0.5
    }
  );

  // Typewriter effect for subtitle
  const subtitle = document.querySelector('.hero-subtitle');
  if (subtitle) {
    const text = subtitle.textContent;
    subtitle.textContent = '';
    subtitle.style.opacity = '1';
    
    gsap.to(subtitle, {
      duration: 2,
      ease: 'none',
      onUpdate: function() {
        const progress = this.progress();
        const currentText = text.substring(0, Math.floor(progress * text.length));
        subtitle.textContent = currentText + '|';
        if (progress === 1) {
          subtitle.textContent = currentText;
        }
      },
      delay: 1
    });
  }

  // Anti-gravity floating elements
  gsap.utils.toArray('.floating-element').forEach((element, index) => {
    gsap.to(element, {
      y: -20,
      rotation: 5,
      duration: 3 + index * 0.5,
      ease: 'power1.inOut',
      yoyo: true,
      repeat: -1,
      delay: index * 0.2
    });
  });

  // Scroll indicator animation
  gsap.to('.scroll-indicator', {
    y: 10,
    duration: 1.5,
    ease: 'power1.inOut',
    yoyo: true,
    repeat: -1
  });
};

// About section animations
export const aboutAnimations = () => {
  // Profile card tilt effect
  const profileCard = document.querySelector('.profile-card');
  if (profileCard) {
    profileCard.addEventListener('mousemove', (e) => {
      const rect = profileCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      gsap.to(profileCard, {
        rotationX: rotateX,
        rotationY: rotateY,
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    profileCard.addEventListener('mouseleave', () => {
      gsap.to(profileCard, {
        rotationX: 0,
        rotationY: 0,
        duration: 0.5,
        ease: 'power2.out'
      });
    });
  }

  // Timeline animation
  gsap.utils.toArray('.timeline-item').forEach((item, index) => {
    gsap.fromTo(item,
      {
        x: -100,
        opacity: 0
      },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        },
        delay: index * 0.2
      }
    );
  });

  // Floating skill badges
  gsap.utils.toArray('.skill-badge').forEach((badge, index) => {
    gsap.to(badge, {
      y: -10,
      x: Math.sin(index) * 5,
      duration: 4 + index * 0.3,
      ease: 'power1.inOut',
      yoyo: true,
      repeat: -1,
      delay: index * 0.1
    });
  });
};

// Projects section animations
export const projectsAnimations = () => {
  // 3D card carousel effect
  const cards = document.querySelectorAll('.project-card');
  
  cards.forEach((card, index) => {
    // Initial animation
    gsap.fromTo(card,
      {
        y: 100,
        opacity: 0,
        rotationY: 45
      },
      {
        y: 0,
        opacity: 1,
        rotationY: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        },
        delay: index * 0.2
      }
    );

    // Hover flip effect
    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        rotationY: 180,
        duration: 0.6,
        ease: 'power2.inOut'
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotationY: 0,
        duration: 0.6,
        ease: 'power2.inOut'
      });
    });
  });

  // Filter animation
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      gsap.fromTo('.project-card',
        {
          scale: 0.8,
          opacity: 0
        },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out'
        }
      );
    });
  });
};

// Skills section animations
export const skillsAnimations = () => {
  // Progress bar animation
  gsap.utils.toArray('.skill-progress').forEach((bar) => {
    const width = bar.dataset.width;
    
    gsap.fromTo(bar,
      {
        width: '0%'
      },
      {
        width: width,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: bar,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });

  // Count up animation for percentages
  gsap.utils.toArray('.skill-percentage').forEach((text) => {
    const target = parseInt(text.dataset.target);
    
    gsap.fromTo({ value: 0 },
      {
        value: target
      },
      {
        value: target,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: text,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        },
        onUpdate: function() {
          text.textContent = Math.round(this.targets()[0].value) + '%';
        }
      }
    );
  });

  // 3D orbiting skill spheres
  const spheres = document.querySelectorAll('.skill-sphere');
  spheres.forEach((sphere, index) => {
    const radius = 150;
    const speed = 20 + index * 5;
    
    gsap.to(sphere, {
      rotation: 360,
      duration: speed,
      ease: 'none',
      repeat: -1,
      transformOrigin: 'center',
      motionPath: {
        path: `M0,${-radius} A${radius},${radius} 0 1,1 0,${radius} A${radius},${radius} 0 1,1 0,${-radius}`,
        autoRotate: true
      }
    });
  });
};

// Contact section animations
export const contactAnimations = () => {
  // Form slide in animation
  gsap.fromTo('.contact-form',
    {
      x: 100,
      opacity: 0
    },
    {
      x: 0,
      opacity: 1,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.contact-form',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    }
  );

  // Input field focus animations
  const inputs = document.querySelectorAll('.form-input');
  inputs.forEach(input => {
    input.addEventListener('focus', () => {
      gsap.to(input, {
        scale: 1.02,
        boxShadow: '0 0 20px rgba(133, 112, 255, 0.3)',
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    input.addEventListener('blur', () => {
      gsap.to(input, {
        scale: 1,
        boxShadow: '0 0 0 rgba(133, 112, 255, 0)',
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  });

  // Social icons bounce animation
  gsap.utils.toArray('.social-icon').forEach((icon, index) => {
    icon.addEventListener('mouseenter', () => {
      gsap.to(icon, {
        y: -5,
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    icon.addEventListener('mouseleave', () => {
      gsap.to(icon, {
        y: 0,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  });
};

// Mouse interaction animations
export const mouseAnimations = () => {
  const cursor = document.querySelector('.custom-cursor');
  const cursorDot = document.querySelector('.custom-cursor-dot');

  if (cursor && cursorDot) {
    document.addEventListener('mousemove', (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: 'power2.out'
      });

      gsap.to(cursorDot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.05,
        ease: 'power2.out'
      });
    });

    // Magnetic button effect
    const magneticButtons = document.querySelectorAll('.magnetic-btn');
    magneticButtons.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.3,
          ease: 'power2.out'
        });
      });

      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      });
    });
  }
};

// Parallax scrolling effect
export const parallaxAnimations = () => {
  gsap.utils.toArray('.parallax-element').forEach((element) => {
    const speed = element.dataset.speed || 0.5;
    
    gsap.to(element, {
      yPercent: -50 * speed,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  });
};

// Initialize all animations
export const initAnimations = () => {
  heroAnimations();
  aboutAnimations();
  projectsAnimations();
  skillsAnimations();
  contactAnimations();
  mouseAnimations();
  parallaxAnimations();
};

// Cleanup animations
export const cleanupAnimations = () => {
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  gsap.killTweensOf('*');
};
