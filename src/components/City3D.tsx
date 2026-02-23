
"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Stars, Float, Text } from "@react-three/drei";
import * as THREE from "three";

interface CityData {
  aqi: number;
  congestion: number;
}

const Building = ({ position, aqi }: { position: [number, number, number], aqi: number }) => {
  // Height scales with AQI (0.5 to 6.0)
  const height = 0.5 + (aqi / 250) * 5.5;
  
  const color = useMemo(() => {
    if (aqi < 50) return "#32CD32"; // Good - Green
    if (aqi < 100) return "#FFD700"; // Moderate - Yellow
    if (aqi < 150) return "#FFA500"; // Poor - Orange
    return "#FF0000"; // Critical - Red
  }, [aqi]);

  return (
    <mesh position={[position[0], height / 2, position[2]]}>
      <boxGeometry args={[0.8, height, 0.8]} />
      <meshStandardMaterial 
        color={color} 
        transparent 
        opacity={0.8}
        emissive={color}
        emissiveIntensity={aqi > 150 ? 0.5 : 0.1}
      />
    </mesh>
  );
};

const Road = ({ position, rotation, congestion }: { position: [number, number, number], rotation: [number, number, number], congestion: number }) => {
  const color = useMemo(() => {
    if (congestion < 30) return "#00BFFF"; // Clear - Blue
    if (congestion < 70) return "#FFD700"; // Moderate - Yellow
    return "#FF0000"; // Heavy - Red
  }, [congestion]);

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[0.3, 15]} />
      <meshStandardMaterial 
        color={color} 
        emissive={color} 
        emissiveIntensity={0.8} 
        side={THREE.DoubleSide} 
      />
    </mesh>
  );
};

const CityScene = ({ data }: { data: CityData }) => {
  const size = 10;
  
  const buildings = useMemo(() => {
    const items = [];
    for (let x = -size / 2; x < size / 2; x++) {
      for (let z = -size / 2; z < size / 2; z++) {
        // Add some randomness to city layout but keep it grid-like
        if (Math.random() > 0.3) {
          items.push(
            <Building 
              key={`b-${x}-${z}`} 
              position={[x * 1.5, 0, z * 1.5]} 
              aqi={data.aqi + (Math.random() * 20 - 10)} // Localized variation
            />
          );
        }
      }
    }
    return items;
  }, [data.aqi]);

  const roads = useMemo(() => {
    const items = [];
    for (let i = -5; i <= 5; i++) {
      items.push(
        <Road 
          key={`rh-${i}`} 
          position={[0, 0.01, i * 1.5]} 
          rotation={[-Math.PI / 2, 0, Math.PI / 2]} 
          congestion={data.congestion} 
        />
      );
      items.push(
        <Road 
          key={`rv-${i}`} 
          position={[i * 1.5, 0.01, 0]} 
          rotation={[-Math.PI / 2, 0, 0]} 
          congestion={data.congestion} 
        />
      );
    }
    return items;
  }, [data.congestion]);

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 15, 10]} intensity={1.5} />
      <directionalLight position={[-5, 5, 5]} intensity={0.5} />
      <group>{buildings}</group>
      <group>{roads}</group>
      <gridHelper args={[30, 30, "#444", "#222"]} />
    </>
  );
};

export function City3D({ aqi, congestion }: CityData) {
  return (
    <div className="w-full h-[600px] bg-[#050505] rounded-xl overflow-hidden border border-primary/20 relative shadow-2xl">
      <div className="absolute top-4 left-4 z-10 space-y-2">
        <div className="bg-black/60 backdrop-blur-md p-3 rounded-lg border border-primary/30">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-2">3D LIVE RENDER</h3>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full animate-pulse bg-primary" />
              <span className="text-[10px] font-mono text-white/80">AQI RESPONSE HEIGHTS: ACTIVE</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full animate-pulse bg-accent" />
              <span className="text-[10px] font-mono text-white/80">TRAFFIC FLOW COLORS: SYNCED</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 right-4 z-10 flex gap-2">
        <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded border border-white/10 text-[10px] font-mono">
          <span className="text-muted-foreground">CAM_X: </span>
          <span className="text-primary font-bold">LOCKED</span>
        </div>
      </div>

      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[12, 10, 12]} fov={45} />
        <OrbitControls 
          enableDamping 
          minDistance={8} 
          maxDistance={25} 
          maxPolarAngle={Math.PI / 2.1} 
        />
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
          <CityScene data={{ aqi, congestion }} />
        </Float>
      </Canvas>
    </div>
  );
}
