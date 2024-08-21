import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

const Model = ({ url }: any) => {
  const { scene }: any = useGLTF(url);
  scene.scale.set(3.5, 3.5, 3.5); // Adjust the values to your needs
  return <primitive object={scene} />;
};

const ModelViewer = ({ modelUrl }: any) => {
  return (
    <Canvas>
      {/* Increase intensity for better lighting */}
      <ambientLight intensity={1.0} /> {/* Brighter ambient light */}
      <directionalLight position={[10, 10, 10]} intensity={1.5} />{" "}
      {/* Brighter directional light */}
      <spotLight
        position={[0, 10, 10]}
        angle={0.3}
        penumbra={1}
        intensity={2.5}
        castShadow
      />
      <OrbitControls />
      <Model url={modelUrl} />
    </Canvas>
  );
};

export default ModelViewer;
