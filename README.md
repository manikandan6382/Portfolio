# 3D Animated Portfolio - Manikandan

A stunning, interactive 3D portfolio website built with React, GSAP, and Three.js. Features anti-gravity effects, smooth animations, and a futuristic design.

## 🚀 Features

### ✨ Visual Effects
- **3D Particle Background** - Interactive particle system with mouse tracking
- **Anti-Gravity Elements** - Floating components with physics-based animations
- **GSAP Animations** - Smooth scroll-triggered animations and transitions
- **Custom Cursor** - Animated cursor with magnetic button effects
- **Glass Morphism** - Modern glass-like UI elements with backdrop blur

### 🎨 Design Elements
- **Neon Color Scheme** - Purple, blue, cyan, and pink accents on dark background
- **Responsive Design** - Mobile-first approach with reduced animations on mobile
- **Typography** - Poppins and Inter fonts for modern, clean look
- **Parallax Scrolling** - Background elements move based on scroll position

### 📱 Sections
1. **Hero Section** - 3D floating name, typewriter effect, social links
2. **About Section** - 3D profile card, timeline, skill badges
3. **Projects Section** - 3D card carousel, filtering, hover effects
4. **Skills Section** - 3D skill spheres, progress bars, category overview
5. **Contact Section** - 3D contact form, social links, availability status

## 🛠️ Tech Stack

- **Frontend**: React 18, JavaScript ES6+
- **Styling**: Tailwind CSS, CSS-in-JS
- **Animations**: GSAP (GreenSock), ScrollTrigger
- **3D Graphics**: Three.js, React Three Fiber, React Three Drei
- **Build Tool**: Vite
- **Icons**: Lucide React

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio-3d
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🎯 Key Components

### Animation System
- **GSAP Animations** (`src/animations/gsapAnimations.js`)
  - Hero section floating effects
  - Scroll-triggered reveals
  - Mouse interaction animations
  - Parallax scrolling effects

- **Three.js Scenes** (`src/animations/threeScenes.js`)
  - Particle systems
  - 3D geometric shapes
  - Interactive 3D cards
  - Skill spheres visualization

### Components Structure
```
src/components/
├── Hero.jsx          # Landing section with 3D effects
├── About.jsx         # Profile and experience timeline
├── Projects.jsx      # Project showcase with filtering
├── Skills.jsx        # Technical skills visualization
└── Contact.jsx       # Contact form and social links
```

### Configuration
- **Personal Info** (`src/utils/constants.js`)
  - Update your personal details
  - Modify skills and experience
  - Add/remove projects
  - Customize social links

## 🎨 Customization

### Update Personal Information
Edit `src/utils/constants.js`:
```javascript
export const PERSONAL_INFO = {
  name: "Your Name",
  role: "Your Role",
  email: "your.email@example.com",
  // ... other details
};
```

### Modify Color Scheme
Edit `tailwind.config.js`:
```javascript
colors: {
  'neon-purple': '#8570FF',
  'neon-blue': '#593CFF',
  'neon-cyan': '#00ffff',
  'neon-pink': '#ff00ff',
  'dark-bg': '#0a0a0a',
}
```

### Add/Remove Projects
Edit `src/utils/constants.js` in the `PROJECTS` array:
```javascript
export const PROJECTS = [
  {
    id: 1,
    title: "Your Project",
    description: "Project description",
    tech: ["React", "JavaScript"],
    liveDemo: "https://your-demo.com",
    github: "https://github.com/yourusername/project",
    featured: true
  }
];
```

## 🚀 Deployment

### Netlify
1. Run `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

### Vercel
1. Connect your GitHub repository
2. Vercel will automatically detect and deploy
3. Configure environment variables if needed

### GitHub Pages
1. Update `vite.config.js` base path if needed
2. Run `npm run build`
3. Deploy `dist` folder to `gh-pages` branch

## 🎯 Performance Optimizations

- **Lazy Loading** - Three.js scenes load on demand
- **Code Splitting** - Components loaded as needed
- **GSAP Will-Change** - Optimized animation performance
- **Debounced Events** - Smooth mouse interactions
- **Reduced Motion** - Accessibility considerations

## 🐛 Troubleshooting

### Common Issues

1. **Three.js not rendering**
   - Check browser compatibility
   - Ensure all dependencies are installed
   - Check console for WebGL errors

2. **GSAP animations not working**
   - Verify ScrollTrigger is registered
   - Check element selectors in animations
   - Ensure proper cleanup on unmount

3. **Build errors**
   - Clear node_modules and reinstall
   - Check for missing imports
   - Verify React Three Fiber compatibility

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📧 Contact

Created by [Manikandan](https://github.com/manikandan6382)

---

**Built with ❤️ using React, GSAP, and Three.js**
