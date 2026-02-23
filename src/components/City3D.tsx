
"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Stars, Environment } from "@react-three/drei";
import * as THREE from "three";

interface CityData {
  aqi: number;
  congestion: number;
}

const Building = ({ position, height, color }: { position: [number, number, number], height: number, color: string }) => {
  return (
    <mesh position={[position[0], height / 2, position[2]]}>
      <boxGeometry args={[0.8, height, 0.8]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
};

const Road = ({ position, rotation, color }: { position: [number, number, number], rotation: [number, number, number], color: string }) => {
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[0.2, 10]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} side={THREE.DoubleSide} />
    </mesh>
  );
};

const CityScene = ({ data }: { data: CityData }) => {
  const grid = useMemo(() => {
    const items = [];
    const size = 10;
    
    // Determine colors based on real-time data
    const getBuildingColor = (val: number) => {
      if (val < 50) return "#32CD32"; // Good
      if (val < 100) return "#FFD700"; // Moderate
      return "#FF4500"; // Poor
    };

    const getRoadColor = (val: number) => {
      if (val < 30) return "#00BFFF"; // Low
      if (val < 70) return "#FFA500"; // Medium
      return "#FF0000"; // High
    };

    const buildingColor = getBuildingColor(data.aqi);
    const roadColor = getRoadColor(data.congestion);

    for (let x = -size / 2; x < size / 2; x++) {
      for (let z = -size / 2; z < size / 2; z++) {
        const height = Math.random() * 2 + 0.5;
        items.push(
          <Building 
            key={`b-${x}-${z}`} 
            position={[x * 1.5, 0, z * 1.5]} 
            height={height} 
            color={buildingColor} 
          />
        );
      }
    }

    // Roads
    for (let i = -5; i <= 5; i++) {
      items.push(<Road key={`rh-${i}`} position={[0, 0.01, i * 1.5]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} color={roadColor} />);
      items.push(<Road key={`rv-${i}`} position={[i * 1.5, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} color={roadColor} />);
    }

    return items;
  }, [data]);

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <group>{grid}</group>
      <gridHelper args={[20, 20, 0x444444, 0x222222]} />
    </>
  );
};

export function City3D({ aqi, congestion }: CityData) {
  return (
    <div className="w-full h-[500px] bg-card rounded-xl overflow-hidden border relative">
      <div className="absolute top-4 left-4 z-10 bg-black/50 backdrop-blur-md p-3 rounded-lg border">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Live 3D View</h3>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: aqi < 50 ? "#32CD32" : aqi < 100 ? "#FFD700" : "#FF4500" }} />
            <span className="text-xs font-mono">AQI: {aqi}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: congestion < 30 ? "#00BFFF" : congestion < 70 ? "#FFA500" : "#FF0000" }} />
            <span className="text-xs font-mono">CONGESTION: {congestion}%</span>
          </div>
        </div>
      </div>
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[8, 8, 8]} />
        <OrbitControls enableDamping minDistance={5} maxDistance={15} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <CityScene data={{ aqi, congestion }} />
      </Canvas>
    </div>
  );
}
