import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, OrbitControls, Environment, MeshDistortMaterial, ContactShadows, Stars } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShapes = () => {
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            const t = state.clock.getElapsedTime();
            meshRef.current.rotation.x = Math.cos(t / 4) / 4;
            meshRef.current.rotation.y = Math.sin(t / 4) / 4;
            meshRef.current.position.y = Math.sin(t / 1.5) / 10;
        }
    });

    return (
        <group>
            {/* Main Floating Object - Abstract Knot */}
            <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                <mesh ref={meshRef} position={[0, 0, 0]} scale={1.8}>
                    <torusKnotGeometry args={[1, 0.3, 128, 16]} />
                    <MeshDistortMaterial
                        color="#7c3aed" // Violet
                        emissive="#4c1d95" // Deep Purple
                        emissiveIntensity={0.5}
                        roughness={0.1}
                        metalness={0.8}
                        distort={0.3}
                        speed={2}
                    />
                </mesh>
            </Float>

            {/* Floating Particles/Orbs */}
            <Float speed={4} rotationIntensity={2} floatIntensity={2} position={[3, 2, -2]}>
                <mesh scale={0.5}>
                    <icosahedronGeometry />
                    <meshStandardMaterial color="#c026d3" emissive="#c026d3" emissiveIntensity={2} toneMapped={false} />
                </mesh>
            </Float>

            <Float speed={3} rotationIntensity={1.5} floatIntensity={1.5} position={[-3, -1.5, -1]}>
                <mesh scale={0.4}>
                    <octahedronGeometry />
                    <meshStandardMaterial color="#6366f1" emissive="#6366f1" emissiveIntensity={2} toneMapped={false} />
                </mesh>
            </Float>
        </group>
    );
};

const Hero3D = () => {
    return (
        <Canvas className="w-full h-full">
            <PerspectiveCamera makeDefault position={[0, 0, 8]} />
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.5} penumbra={1} intensity={2} color="#c084fc" />
            <pointLight position={[-10, -10, -5]} intensity={5} color="#4c1d95" />

            <Suspense fallback={null}>
                <FloatingShapes />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <Environment preset="city" />
                <ContactShadows position={[0, -3.5, 0]} opacity={0.6} scale={10} blur={2.5} far={4} color="#581c87" />
            </Suspense>

            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} minPolarAngle={Math.PI / 2.5} maxPolarAngle={Math.PI / 1.5} />
        </Canvas>
    );
};

export default Hero3D;
