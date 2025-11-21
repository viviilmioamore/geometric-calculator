import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Box, Cone, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

// Создаем материал жидкого хрома
const LiquidChromeMaterial = () => {
  return (
    <meshPhysicalMaterial
      color="#ffffff"
      metalness={0.95}
      roughness={0.05}
      clearcoat={1.0}
      clearcoatRoughness={0.05}
      transmission={0.3}
      opacity={1}
      transparent={false}
      iridescence={1}
      iridescenceIOR={1.4}
      iridescenceThicknessRange={[200, 800]}
      envMapIntensity={3}
      reflectivity={1}
      sheen={0.5}
      sheenRoughness={0.2}
      sheenColor="#ffffff"
    />
  );
};

// Квадратная платформа под фигурой
const SquarePlatform = () => {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]} receiveShadow>
      <planeGeometry args={[8, 8]} />
      <meshStandardMaterial 
        color="#0a0a0a"
        metalness={0.8}
        roughness={0.2}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
};

// Квадратный фон
const SquareBackground = () => {
  return (
    <mesh position={[0, 0, -6]}>
      <planeGeometry args={[12, 12]} />
      <meshStandardMaterial 
        color="#1a1a1a"
        metalness={0.3}
        roughness={0.7}
        side={THREE.DoubleSide}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
};

// Боковые стенки для создания квадратного "зала"
const SquareWalls = () => {
  return (
    <>
      {/* Верхняя стенка */}
      <mesh position={[0, 6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial 
          color="#1a1a1a"
          metalness={0.3}
          roughness={0.7}
          side={THREE.DoubleSide}
          transparent
          opacity={0.6}
        />
      </mesh>
      {/* Нижняя стенка */}
      <mesh position={[0, -6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial 
          color="#1a1a1a"
          metalness={0.3}
          roughness={0.7}
          side={THREE.DoubleSide}
          transparent
          opacity={0.6}
        />
      </mesh>
      {/* Левая стенка */}
      <mesh position={[-6, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial 
          color="#1a1a1a"
          metalness={0.3}
          roughness={0.7}
          side={THREE.DoubleSide}
          transparent
          opacity={0.6}
        />
      </mesh>
      {/* Правая стенка */}
      <mesh position={[6, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial 
          color="#1a1a1a"
          metalness={0.3}
          roughness={0.7}
          side={THREE.DoubleSide}
          transparent
          opacity={0.6}
        />
      </mesh>
    </>
  );
};

function ShapeModel({ shape }) {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Плавное вращение вокруг всех осей
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.8;
      meshRef.current.rotation.z += delta * 0.3;
    }
  });

  switch (shape) {
    case 'circle':
      return (
        <Sphere args={[1.8, 64, 64]} ref={meshRef}>
          <LiquidChromeMaterial />
        </Sphere>
      );
    case 'triangle':
      return (
        <Cone args={[1.5, 2.5, 3]} ref={meshRef}>
          <LiquidChromeMaterial />
        </Cone>
      );
    case 'rectangle':
      return (
        <Box args={[2.8, 1.8, 2.2]} ref={meshRef}>
          <LiquidChromeMaterial />
        </Box>
      );
    case 'cube':
      return (
        <Box args={[2.2, 2.2, 2.2]} ref={meshRef}>
          <LiquidChromeMaterial />
        </Box>
      );
    case 'sphere':
      return (
        <Sphere args={[1.8, 64, 64]} ref={meshRef}>
          <LiquidChromeMaterial />
        </Sphere>
      );
    case 'trapezoid':
      return (
        <Cylinder args={[1.6, 1.2, 2.2, 32]} ref={meshRef}>
          <LiquidChromeMaterial />
        </Cylinder>
      );
    default:
      return (
        <Sphere args={[1.8, 64, 64]} ref={meshRef}>
          <LiquidChromeMaterial />
        </Sphere>
      );
  }
}

// Сцена с квадратным окружением
const Scene = ({ shape }) => {
  return (
    <>
      {/* Освещение */}
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <pointLight position={[-5, 3, -5]} intensity={0.8} color="#4a90e2" />
      <pointLight position={[5, 3, 5]} intensity={0.6} color="#e24a8a" />
      
      {/* Квадратное окружение */}
      <SquareBackground />
      <SquareWalls />
      <SquarePlatform />
      
      {/* Основная фигура */}
      <group position={[0, 0, 0]}>
        <ShapeModel shape={shape} />
      </group>
    </>
  );
};

export default function ThreeScene({ shape }) {
  return (
    <div style={{ 
      height: '400px', 
      width: '100%', 
      marginBottom: '30px',
      borderRadius: '15px',
      overflow: 'hidden',
      background: 'transparent',
      position: 'relative'
    }}>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45 }}
        gl={{ 
          antialias: true,
          alpha: true,
          powerPreference: "high-performance"
        }}
        shadows
        dpr={[1, 2]}
      >
        {/* Прозрачный фон */}
        <color attach="background" args={['transparent']} />
        
        <Scene shape={shape} />
        
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          maxPolarAngle={Math.PI}
          minPolarAngle={0}
          enableDamping
          dampingFactor={0.05}
          rotateSpeed={0.8}
          zoomSpeed={0.8}
          minDistance={5}
          maxDistance={15}
        />
      </Canvas>
      
      {/* Стилизованная рамка для квадратного вида */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        borderRadius: '15px',
        background: `linear-gradient(
          135deg, 
          rgba(106, 17, 203, 0.1) 0%, 
          rgba(37, 117, 252, 0.05) 50%,
          rgba(106, 17, 203, 0.1) 100%
        )`,
        pointerEvents: 'none',
        zIndex: 1,
        border: '2px solid rgba(255, 255, 255, 0.1)',
        boxShadow: `
          inset 0 0 50px rgba(106, 17, 203, 0.1),
          0 0 30px rgba(0, 0, 0, 0.3)
        `
      }} />
      
      {/* Угловые акценты */}
      <div style={{
        position: 'absolute',
        top: '10px',
        left: '10px',
        right: '10px',
        bottom: '10px',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        borderRadius: '8px',
        pointerEvents: 'none',
        zIndex: 2
      }} />
    </div>
  );
}