
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Earth from './Earth';
import './EarthScene.css';

export default function EarthScene() {
  return (
    <div className="earth-scene">
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />

        <directionalLight
          position={[3, 2, 4]}
          intensity={2.5}
        />

        <Earth />

        <OrbitControls
          enableZoom
          enablePan={false}
          minDistance={3}
          maxDistance={6}
          autoRotate={false}
        />
      </Canvas>
    </div>
  );
}
