"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

interface ShapeProps {
    color: string;
    isFocused: boolean;
}

function RotatingShape({ color, isFocused }: ShapeProps) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state, delta) => {
        if (meshRef.current && isFocused) {
            meshRef.current.rotation.y += delta * 0.5;
            meshRef.current.rotation.x += delta * 0.2;
        }
    });

    return (
        <mesh ref={meshRef}>
            <octahedronGeometry args={[1.5, 0]} />
            <meshStandardMaterial
                color={color}
                roughness={0.2}
                metalness={0.8}
            />
        </mesh>
    );
}

interface Menu3DProps {
    color: string;
    isFocused: boolean;
}

export function Menu3D({ color, isFocused }: Menu3DProps) {
    return (
        <div className="w-full h-full pointer-events-none">
            <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }}>
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} intensity={1.5} penumbra={1} />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color={color} />
                <RotatingShape color={color} isFocused={isFocused} />
                <Environment preset="city" />
            </Canvas>
        </div>
    );
}
