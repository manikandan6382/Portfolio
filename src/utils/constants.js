import { Github, Linkedin, Mail } from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Manikandan",
  role: "Frontend Developer",
  experience: "2.5 years",
  location: "Madurai, India",
  email: "manikandan6382.dev@gmail.com",
  phone: "+91 6382950945",
  github: "https://github.com/manikandan6382",
  linkedin: "https://www.linkedin.com/in/mani-kandan-ui",
  portfolio: "https://manikandan6382.github.io"
};

export const SKILLS = {
  frontend: [
    { name: "React", level: 85, category: "Frontend" },
    { name: "JavaScript", level: 90, category: "Frontend" },
    { name: "HTML5", level: 95, category: "Frontend" },
    { name: "CSS3", level: 90, category: "Frontend" },
    { name: "Tailwind CSS", level: 85, category: "Frontend" },
    { name: "Bootstrap", level: 80, category: "Frontend" },
    { name: "Sass", level: 75, category: "Frontend" }
  ],
  tools: [
    { name: "Git", level: 85, category: "Tools" },
    { name: "GSAP", level: 70, category: "Tools" },
    { name: "Three.js", level: 65, category: "Tools" },
    { name: "Vite", level: 80, category: "Tools" },
    { name: "Jira", level: 75, category: "Tools" }
  ],
  learning: [
    { name: "TypeScript", level: 60, category: "Learning" },
    { name: "Redux", level: 50, category: "Learning" },
    { name: "Node.js", level: 40, category: "Learning" }
  ]
};

export const PROJECTS = [
  {
    id: 1,
    title: "Makent Vacation Rental",
    description: "Complete vacation rental platform similar to Airbnb with property listings, booking system, payment integration, and admin dashboard. Implemented responsive design and maintained UI consistency across the platform.",
    image: "/api/placeholder/400/300",
    tech: ["HTML", "CSS", "SCSS", "JavaScript", "Bootstrap", "jQuery"],
    liveDemo: "https://makent.goferzone.com/",
    github: null,
    featured: true
  },
  {
    id: 2,
    title: "Promogator",
    description: "E-commerce platform for promotional products and merchandise with advanced filtering and order management system.",
    image: "/api/placeholder/400/300",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    liveDemo: "http://promogator.com/",
    github: null,
    featured: true
  },
  {
    id: 3,
    title: "Cliqbuy",
    description: "E-commerce platform with product catalog, shopping cart, and secure payment processing.",
    image: "/api/placeholder/400/300",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    liveDemo: "https://cliqbuy.goferzone.com/",
    github: null,
    featured: true
  },
  {
    id: 4,
    title: "Driver Lite",
    description: "Lightweight driver management application with essential features for transportation services.",
    image: "/api/placeholder/400/300",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    liveDemo: "https://driverlite.trioangledemo.com/",
    github: null,
    featured: true
  },
  {
    id: 5,
    title: "Passup",
    description: "Event management and ticketing platform for creating and managing events with online ticket sales.",
    image: "/api/placeholder/400/300",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    liveDemo: "https://passup.goferzone.com/",
    github: null,
    featured: false
  },
  {
    id: 6,
    title: "Boxbid",
    description: "Online auction platform for bidding on various items with real-time bidding system.",
    image: "/api/placeholder/400/300",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    liveDemo: "https://boxbid.io/",
    github: null,
    featured: false
  },
  {
    id: 7,
    title: "Goferjek",
    description: "On-demand service booking platform connecting users with local service providers for various needs.",
    image: "/api/placeholder/400/300",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    liveDemo: "https://goferjek.goferzone.com/",
    github: null,
    featured: false
  },
  {
    id: 8,
    title: "Makent Space",
    description: "Parking space rental platform for hourly and daily parking bookings with location-based search and real-time availability.",
    image: "/api/placeholder/400/300",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    liveDemo: "https://makentspace.trioangle.com/",
    github: null,
    featured: false
  },
  {
    id: 9,
    title: "Makent Cars",
    description: "Car rental platform with vehicle inventory, booking system, and payment integration for seamless car rental experience.",
    image: "/api/placeholder/400/300",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    liveDemo: "https://makentcars.trioangle.com/",
    github: null,
    featured: false
  },
  {
    id: 10,
    title: "Tutor4Me",
    description: "Educational platform connecting students with tutors for online learning sessions.",
    image: "/api/placeholder/400/300",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    liveDemo: "https://tutor4me.sg/",
    github: null,
    featured: false
  },
  {
    id: 11,
    title: "Xelphy",
    description: "Modern web application with innovative features and user-friendly interface.",
    image: "/api/placeholder/400/300",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    liveDemo: "https://xelphy.com/",
    github: null,
    featured: false
  },
  {
    id: 12,
    title: "Service New Gofer",
    description: "Student space service platform for educational services and provider management.",
    image: "/api/placeholder/400/300",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    liveDemo: "https://servicenewgofer83.trioangledemo.com/studentspace/public",
    github: null,
    featured: false
  },
  {
    id: 13,
    title: "Gallery Web App",
    description: "Personal project - Full-stack image gallery with CRUD operations, useReducer state management, and Cloudinary integration",
    image: "/api/placeholder/400/300",
    tech: ["React", "useReducer", "Cloudinary", "GSAP", "Tailwind"],
    liveDemo: "https://manikandan6382.github.io/Gallery",
    github: "https://github.com/manikandan6382/Gallery",
    featured: false
  }
];

export const EXPERIENCE = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Trioangle Technologies",
    location: "Madurai, India",
    period: "2023 - Present",
    description: "Built responsive web interfaces for 15+ projects including e-commerce platforms and vacation rental systems. Improved page speed from 20 to 85+ and implemented skeleton loaders.",
    achievements: [
      "Developed 15+ responsive components",
      "Improved page speed by 325%",
      "Introduced skeleton loaders",
      "Mentored junior developers"
    ]
  }
];

export const EDUCATION = [
  {
    id: 1,
    degree: "Bachelor of Arts (BA)",
    field: "English",
    institution: "MSS Wakf Board College",
    period: "2020 - 2023",
    description: "Graduated with focus on English literature and communication skills."
  }
];

export const SOCIAL_LINKS = [
  {
    name: "GitHub",
    icon: Github,
    url: "https://github.com/manikandan6382",
    color: "#ffffff"
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://www.linkedin.com/in/mani-kandan-ui",
    color: "#0077B5"
  },
  {
    name: "Email",
    icon: Mail,
    url: "mailto:manikandan6382.dev@gmail.com",
    color: "#EA4335"
  }
];

export const ANIMATION_CONFIG = {
  scrollTrigger: {
    scrub: 1,
    start: "top 80%",
    end: "bottom 20%"
  },
  antiGravity: {
    duration: 4,
    ease: "power1.inOut",
    yoyo: true,
    repeat: -1
  },
  float: {
    duration: 6,
    ease: "power1.inOut",
    y: -20,
    yoyo: true,
    repeat: -1
  }
};

export const COLORS = {
  primary: "#8570FF",
  secondary: "#593CFF",
  accent: "#00ffff",
  pink: "#ff00ff",
  dark: "#0a0a0a",
  light: "#ffffff"
};
