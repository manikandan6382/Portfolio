import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, Text, Stars, MeshDistortMaterial } from '@react-three/drei';
import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';

// Space Scene Component
export const SpaceScene = () => {
  const starsRef = useRef();
  
  const stars = useMemo(() => {
    const positions = new Float32Array(10000 * 3);
    const colors = new Float32Array(10000 * 3);
    
    for (let i = 0; i < 10000 * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 50;
      positions[i + 1] = (Math.random() - 0.5) * 50;
      positions[i + 2] = (Math.random() - 0.5) * 50;
      
      const brightness = Math.random() * 0.8 + 0.2;
      colors[i] = brightness;
      colors[i + 1] = brightness;
      colors[i + 2] = brightness;
    }
    
    return { positions, colors };
  }, []);

  useFrame((state) => {
    if (starsRef.current) {
      starsRef.current.rotation.y += 0.0001;
      starsRef.current.rotation.x += 0.00005;
    }
  });

  return (
    <>
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={stars.positions.length / 3}
            array={stars.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={stars.colors.length / 3}
            array={stars.colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
    </>
  );
};

// Particle Background Component
export const ParticleBackground = () => {
  const particlesRef = useRef();
  
  const particles = useMemo(() => {
    const positions = new Float32Array(5000 * 3);
    const colors = new Float32Array(5000 * 3);
    
    for (let i = 0; i < 5000 * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 10;
      positions[i + 1] = (Math.random() - 0.5) * 10;
      positions[i + 2] = (Math.random() - 0.5) * 10;
      
      colors[i] = Math.random() * 0.5 + 0.5; // R
      colors[i + 1] = Math.random() * 0.5 + 0.5; // G
      colors[i + 2] = Math.random() * 0.5 + 0.8; // B (more blue/purple)
    }
    
    return { positions, colors };
  }, []);

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.positions.length / 3}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particles.colors.length / 3}
          array={particles.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
};

// Floating Geometric Shapes
export const FloatingShapes = () => {
  return (
    <>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[-2, 1, 0]}>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial color="#8570FF" emissive="#8570FF" emissiveIntensity={0.2} />
        </mesh>
      </Float>
      
      <Float speed={3} rotationIntensity={0.8} floatIntensity={0.6}>
        <mesh position={[2, -1, 0]}>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial color="#593CFF" emissive="#593CFF" emissiveIntensity={0.3} />
        </mesh>
      </Float>
      
      <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.4}>
        <mesh position={[0, 2, -1]}>
          <coneGeometry args={[0.3, 0.6, 8]} />
          <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={0.2} />
        </mesh>
      </Float>
      
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.5}>
        <mesh position={[-1, -2, 1]}>
          <torusGeometry args={[0.3, 0.1, 16, 32]} />
          <meshStandardMaterial color="#ff00ff" emissive="#ff00ff" emissiveIntensity={0.2} />
        </mesh>
      </Float>
    </>
  );
};

// 3D Text Component
export const ThreeDText = ({ text, position = [0, 0, 0], color = "#8570FF" }) => {
  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
      <Text
        position={position}
        color={color}
        fontSize={0.5}
        anchorX="center"
        anchorY="middle"
      >
        {text}
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.2}
          metalness={0.8}
          roughness={0.2}
        />
      </Text>
    </Float>
  );
};

// Interactive 3D Card Component
export const ThreeDCard = ({ children, position = [0, 0, 0], rotation = [0, 0, 0] }) => {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={rotation}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.1 : 1}
    >
      <boxGeometry args={[3, 2, 0.1]} />
      <MeshDistortMaterial
        color="#8570FF"
        attach="material"
        distort={0.3}
        speed={2}
        roughness={0.2}
        metalness={0.8}
      />
      {children}
    </mesh>
  );
};

// Skill Spheres Component
export const SkillSpheres = ({ skills }) => {
  return skills.map((skill, index) => {
    const angle = (index / skills.length) * Math.PI * 2;
    const radius = 2;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const y = Math.sin(index * 0.5) * 0.5;

    return (
      <Float key={skill.name} speed={2 + index * 0.2} rotationIntensity={0.3} floatIntensity={0.3}>
        <mesh position={[x, y, z]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#8570FF" : "#593CFF"}
            emissive={index % 2 === 0 ? "#8570FF" : "#593CFF"}
            emissiveIntensity={0.3}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        <Text
          position={[x, y + 0.3, z]}
          color="#ffffff"
          fontSize={0.1}
          anchorX="center"
          anchorY="middle"
        >
          {skill.name}
        </Text>
      </Float>
    );
  });
};

// Mouse Follow Effect Component
export const MouseFollowEffect = () => {
  const meshRef = useRef();

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.1, 16, 16]} />
      <meshStandardMaterial
        color="#8570FF"
        emissive="#8570FF"
        emissiveIntensity={0.5}
        transparent
        opacity={0.6}
      />
    </mesh>
  );
};

// Hero 3D Scene
export const HeroScene = () => {
  return (
    <>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <ParticleBackground />
      <FloatingShapes />
      <MouseFollowEffect />
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#8570FF" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#593CFF" />
    </>
  );
};

// About 3D Scene
export const AboutScene = () => {
  return (
    <>
      <ThreeDText text="About Me" position={[0, 1, 0]} color="#8570FF" />
      <ThreeDCard position={[0, 0, 0]}>
        <Text position={[0, 0, 0.06]} color="#ffffff" fontSize={0.2} anchorX="center" anchorY="middle">
          Manikandan
        </Text>
        <Text position={[0, -0.3, 0.06]} color="#cccccc" fontSize={0.1} anchorX="center" anchorY="middle">
          Frontend Developer
        </Text>
      </ThreeDCard>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#8570FF" />
    </>
  );
};

// Skills 3D Scene
export const SkillsScene = ({ skills }) => {
  return (
    <>
      <ThreeDText text="Skills" position={[0, 2, 0]} color="#593CFF" />
      <SkillSpheres skills={skills} />
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 3, 0]} intensity={1} color="#593CFF" />
      <pointLight position={[3, 0, 3]} intensity={0.5} color="#8570FF" />
      <pointLight position={[-3, 0, -3]} intensity={0.5} color="#00ffff" />
    </>
  );
};

// Projects 3D Scene
export const ProjectsScene = () => {
  return (
    <>
      <ThreeDText text="Projects" position={[0, 2, 0]} color="#00ffff" />
      <group position={[0, 0, 0]}>
        <ThreeDCard position={[-2, 0, 0]} rotation={[0, Math.PI / 6, 0]} />
        <ThreeDCard position={[0, 0, 0]} rotation={[0, 0, 0]} />
        <ThreeDCard position={[2, 0, 0]} rotation={[0, -Math.PI / 6, 0]} />
      </group>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#00ffff" />
      <directionalLight position={[-5, 5, -5]} intensity={0.5} color="#ff00ff" />
    </>
  );
};

// Contact 3D Scene
export const ContactScene = () => {
  return (
    <>
      <ThreeDText text="Contact" position={[0, 2, 0]} color="#ff00ff" />
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2, 1, 0.5]} />
          <MeshDistortMaterial
            color="#ff00ff"
            attach="material"
            distort={0.2}
            speed={1}
            roughness={0.3}
            metalness={0.7}
          />
        </mesh>
      </Float>
      <ambientLight intensity={0.3} />
      <pointLight position={[3, 3, 3]} intensity={1} color="#ff00ff" />
      <pointLight position={[-3, -3, -3]} intensity={0.5} color="#8570FF" />
    </>
  );
};

// Main 3D Canvas Wrapper
export const ThreeCanvas = ({ children, cameraPosition = [0, 0, 5] }) => {
  return (
    <Canvas
      camera={{ position: cameraPosition, fov: 75 }}
      style={{ background: 'linear-gradient(to bottom, #0a0a0a, #1a1a2e)' }}
      gl={{ antialias: true, alpha: true }}
    >
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
      />
      {children}
    </Canvas>
  );
};
