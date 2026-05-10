import React, { Suspense, useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const randomPointInSphere = (radius) => {
    const u = Math.random();
    const v = Math.random();
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);
    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.sin(phi) * Math.sin(theta);
    const z = radius * Math.cos(phi);
    return new THREE.Vector3(x, y, z);
};

function Neuron({ position, connectedTo }) {
  const lineRefs = useRef([]);
  const materialRef = useRef();

  useFrame(() => {
    lineRefs.current.forEach(ref => {
      if(ref) ref.material.dashOffset -= 0.0005;
    });
  });

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.emissive = new THREE.Color("#fbbf24");
      materialRef.current.emissiveIntensity = 1;
      materialRef.current.roughness = 0.2;
      materialRef.current.metalness = 0.8;
    }
  }, []);

  return (
    <>
      <Sphere position={position} args={[0.03, 16, 16]}>
        <meshStandardMaterial 
          ref={materialRef} 
          color="#fbbf24" 
        />
      </Sphere>
      {connectedTo.map((end, i) => (
        <Line 
          key={i} 
          ref={el => lineRefs.current[i] = el}
          points={[position, end]} 
          color="#f59e0b" 
          lineWidth={0.5} 
          dashed={true} 
          dashSize={0.05}
          gapSize={0.05}
        />
      ))}
    </>
  );
}

function NeuralNetwork({ count = 20, radius = 2 }) {
  const neurons = useMemo(() => {
    const points = Array.from({ length: count }, () => randomPointInSphere(radius));
    return points.map((point, i) => {
      const connections = [];
      const numConnections = Math.floor(Math.random() * 2) + 1;
      for (let j = 0; j < numConnections; j++) {
        const randomIndex = Math.floor(Math.random() * count);
        if (randomIndex !== i) {
          connections.push(points[randomIndex]);
        }
      }
      return { position: point, connectedTo: connections };
    });
  }, [count, radius]);

  const groupRef = useRef();
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
      groupRef.current.rotation.x += delta * 0.02;
      groupRef.current.rotation.z += delta * 0.01;
    }
  });

  return (
    <group ref={groupRef}>
      {neurons.map((neuron, i) => (
        <Neuron key={i} position={neuron.position} connectedTo={neuron.connectedTo} />
      ))}
    </group>
  );
}

function SceneLights() {
  const light1 = useRef();
  const light2 = useRef();
  const ambientLightRef = useRef();

  useEffect(() => {
    if (light1.current) {
      light1.current.intensity = 0.8;
      light1.current.position.set(10, 10, 10);
    }
    if (light2.current) {
      light2.current.intensity = 0.4;
      light2.current.position.set(-10, -10, -10);
    }
    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = 0.4;
    }
  }, []);

  return (
    <>
      <ambientLight ref={ambientLightRef} />
      <pointLight ref={light1} color="#f59e0b" />
      <pointLight ref={light2} color="#4f46e5" />
    </>
  );
}

const IitPage3DModel = React.memo(() => {
  return (
    <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-20">
      <Canvas camera={{ position: [0, 0, 7], fov: 75 }} dpr={[1, 1]}>
        <SceneLights />
        <Suspense fallback={null}>
          <Float speed={1} rotationIntensity={0.2} floatIntensity={0.4}>
            <NeuralNetwork />
          </Float>
        </Suspense>
      </Canvas>
    </div>
  );
});

export default IitPage3DModel;