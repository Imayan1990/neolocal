import React, { useRef, useEffect, useState, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html, Environment, Float, Sparkles, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

// Enhanced particle system component
const ParticleSystem = () => {
  const particlesRef = useRef();
  
  const particleCount = 100;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = Math.random() * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (particlesRef?.current) {
      particlesRef.current.rotation.y = state?.clock?.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        color="#60a5fa"
        transparent
        opacity={0.6}
        sizeAttenuation={true}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// Enhanced floating islands/platforms
const FloatingPlatform = ({ position, size = 1 }) => {
  const platformRef = useRef();
  
  useFrame((state) => {
    if (platformRef?.current) {
      platformRef.current.position.y = position?.[1] + Math.sin(state?.clock?.elapsedTime * 0.5 + position?.[0]) * 0.2;
    }
  });

  return (
    <Float speed={0.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={platformRef} position={position}>
        <RoundedBox args={[size * 3, 0.2, size * 3]} radius={0.1} smoothness={4}>
          <meshStandardMaterial
            color="#f8fafc"
            transparent
            opacity={0.8}
            roughness={0.2}
            metalness={0.1}
          />
        </RoundedBox>
        <Sparkles
          count={20}
          scale={size * 2}
          size={2}
          speed={0.3}
          opacity={0.4}
          color="#60a5fa"
        />
      </group>
    </Float>
  );
};

// Enhanced listing pin with holographic effects
const ListingPin = ({ position, listing, onClick, isHighlighted }) => {
  const meshRef = useRef();
  const glowRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef?.current) {
      meshRef.current.rotation.y = Math.sin(state?.clock?.elapsedTime * 0.8) * 0.15;
      meshRef.current.position.y = position?.[1] + Math.sin(state?.clock?.elapsedTime * 2) * 0.15;
    }
    
    if (glowRef?.current) {
      glowRef.current.scale.setScalar(1 + Math.sin(state?.clock?.elapsedTime * 3) * 0.1);
    }
  });

  const getCategoryColor = (category) => {
    const colors = {
      restaurant: '#ef4444',
      retail: '#3b82f6',
      service: '#10b981',
      healthcare: '#8b5cf6',
      entertainment: '#f59e0b'
    };
    return colors?.[category] || '#6b7280';
  };

  const categoryColor = getCategoryColor(listing?.category);

  return (
    <Float speed={1} rotationIntensity={0.3} floatIntensity={0.5}>
      <group position={position}>
        {/* Glowing base ring */}
        <mesh ref={glowRef} position={[0, -0.8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.8, 1.2, 32]} />
          <meshBasicMaterial
            color={categoryColor}
            transparent
            opacity={hovered || isHighlighted ? 0.4 : 0.2}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Main pin body with holographic effect */}
        <mesh
          ref={meshRef}
          onClick={() => onClick(listing)}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          scale={hovered || isHighlighted ? 1.3 : 1}
        >
          <cylinderGeometry args={[0.4, 0.15, 2, 12]} />
          <meshPhysicalMaterial
            color={categoryColor}
            emissive={categoryColor}
            emissiveIntensity={hovered || isHighlighted ? 0.4 : 0.1}
            roughness={0.1}
            metalness={0.8}
            clearcoat={1.0}
            clearcoatRoughness={0.1}
            transmission={hovered ? 0.2 : 0}
          />
        </mesh>

        {/* Holographic top sphere */}
        <mesh position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.3, 20, 20]} />
          <meshPhysicalMaterial
            color={categoryColor}
            emissive={categoryColor}
            emissiveIntensity={hovered || isHighlighted ? 0.6 : 0.2}
            roughness={0}
            metalness={1}
            transmission={0.3}
            ior={1.5}
          />
        </mesh>

        {/* Energy particles around pin */}
        {(hovered || isHighlighted) && (
          <Sparkles
            count={15}
            scale={2}
            size={3}
            speed={0.8}
            opacity={0.6}
            color={categoryColor}
          />
        )}

        {/* Enhanced hover tooltip with glassmorphism */}
        {hovered && (
          <Html position={[0, 2.2, 0]} center>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-2xl min-w-56 transform-gpu">
              <div className="flex items-center space-x-3 mb-2">
                <div 
                  className="w-3 h-3 rounded-full shadow-lg"
                  style={{ backgroundColor: categoryColor }}
                />
                <h4 className="font-semibold text-sm text-foreground">{listing?.name}</h4>
              </div>
              <p className="text-xs text-muted-foreground capitalize mb-2">{listing?.category}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  <span className="text-amber-400">★</span>
                  <span className="text-xs font-medium">{listing?.rating}</span>
                  <span className="text-xs text-muted-foreground">({listing?.reviews})</span>
                </div>
                <span className="text-xs text-primary font-medium">{listing?.distance}km</span>
              </div>
              {listing?.isOpen ? (
                <div className="flex items-center space-x-1 mt-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span className="text-xs text-emerald-600 font-medium">Open</span>
                </div>
              ) : (
                <div className="flex items-center space-x-1 mt-2">
                  <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                  <span className="text-xs text-red-600 font-medium">Closed</span>
                </div>
              )}
            </div>
          </Html>
        )}
      </group>
    </Float>
  );
};

// Enhanced ground with subtle patterns
const Ground = () => {
  return (
    <group>
      {/* Main ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial
          color="#f8fafc"
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
      
      {/* Grid pattern overlay */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.45, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshBasicMaterial
          color="#e2e8f0"
          transparent
          opacity={0.3}
          wireframe={true}
        />
      </mesh>
    </group>
  );
};

// Enhanced lighting setup with multiple sources
const Lighting = () => {
  return (
    <>
      <ambientLight intensity={0.6} color="#f0f9ff" />
      <directionalLight
        position={[15, 15, 8]}
        intensity={1.2}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={4096}
        shadow-mapSize-height={4096}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      <pointLight position={[-15, 10, -15]} intensity={0.4} color="#60a5fa" />
      <pointLight position={[15, 5, 15]} intensity={0.3} color="#f59e0b" />
      <spotLight
        position={[0, 20, 0]}
        angle={Math.PI / 6}
        penumbra={0.5}
        intensity={0.5}
        color="#8b5cf6"
        target-position={[0, 0, 0]}
        castShadow
      />
    </>
  );
};

// Camera animation component
const CameraController = ({ cameraPosition, onCameraChange }) => {
  const { camera } = useThree();
  
  useEffect(() => {
    camera.position.set(...cameraPosition);
  }, [camera, cameraPosition]);

  return null;
};

// Main 3D Scene component with enhanced visuals
const Scene3D = ({ listings, onPinClick, highlightedListings, cameraPosition, onCameraChange }) => {
  const controlsRef = useRef();

  // Create floating platforms based on listing positions
  const platforms = useMemo(() => {
    return listings?.map((listing, index) => ({
      position: [listing?.x, -1, listing?.z],
      size: 1 + Math.random() * 0.5,
      id: listing?.id
    }));
  }, [listings]);

  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        camera={{ position: cameraPosition, fov: 65 }}
        className="w-full h-full"
        onCreated={({ gl, scene }) => {
          gl.setClearColor('#fafbfc');
          gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
          gl.shadowMap.enabled = true;
          gl.shadowMap.type = THREE.PCFSoftShadowMap;
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.2;
          scene.fog = new THREE.Fog('#fafbfc', 30, 100);
        }}
      >
        {/* Enhanced environment and lighting */}
        <Environment preset="city" background={false} />
        <Lighting />
        
        {/* Particle system for ambient effect */}
        <ParticleSystem />
        
        {/* Enhanced ground */}
        <Ground />
        
        {/* Floating platforms */}
        {platforms?.map((platform) => (
          <FloatingPlatform
            key={platform?.id}
            position={platform?.position}
            size={platform?.size}
          />
        ))}
        
        {/* Enhanced listing pins */}
        {listings?.map((listing) => (
          <ListingPin
            key={listing?.id}
            position={[listing?.x, 0, listing?.z]}
            listing={listing}
            onClick={onPinClick}
            isHighlighted={highlightedListings?.includes(listing?.id)}
          />
        ))}

        {/* Camera controller */}
        <CameraController 
          cameraPosition={cameraPosition}
          onCameraChange={onCameraChange}
        />

        {/* Enhanced camera controls */}
        <OrbitControls
          ref={controlsRef}
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          enableDamping={true}
          dampingFactor={0.05}
          minDistance={8}
          maxDistance={35}
          minPolarAngle={Math.PI / 8}
          maxPolarAngle={Math.PI / 2}
          maxAzimuthAngle={Math.PI}
          minAzimuthAngle={-Math.PI}
          onChange={onCameraChange}
          autoRotate={false}
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
};

export default Scene3D;