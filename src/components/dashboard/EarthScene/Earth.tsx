
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { useLoader } from '@react-three/fiber';

interface EarthProps {
  onReady: () => void;
}

export default function Earth({ onReady }: EarthProps) {
  const earthRef = useRef<THREE.Mesh>(null);
  const hasRendered = useRef(false);

  const texture = useLoader(
    THREE.TextureLoader,
    '/textures/earth-day.png'
  );

  texture.colorSpace = THREE.SRGBColorSpace;

  useFrame((_, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <>
      <group scale={0.82}>
        <Sphere
          ref={earthRef}
          args={[1.35, 64, 64]}
          onAfterRender={() => {
            if (!hasRendered.current) {
              hasRendered.current = true;
              onReady();
            }
          }}
        >
          <meshStandardMaterial
            map={texture}
            roughness={1}
          />
        </Sphere>

        <Sphere args={[1.42, 64, 64]}>
          <meshBasicMaterial
            color="#4ade80"
            transparent
            opacity={0.08}
            side={THREE.BackSide}
          />
        </Sphere>
      </group>
    </>
  );
}
