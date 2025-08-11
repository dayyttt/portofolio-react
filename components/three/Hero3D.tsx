"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Lights from "./Lights";
import Model from "./Model";

export default function Hero3D() {
  return (
    <div className="w-full h-[400px]">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <Lights />
        <Model />
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}
