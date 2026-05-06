'use client';

import { ReactNode } from 'react';
import { Canvas as R3FCanvas, CanvasProps } from '@react-three/fiber';
import { PerspectiveCamera, Environment } from '@react-three/drei';

interface CustomCanvasProps extends Omit<CanvasProps, 'children'> {
  children: ReactNode;
}

export function Canvas({ children, ...props }: CustomCanvasProps) {
  return (
    <R3FCanvas
      {...props}
      gl={{
        antialias: true,
        alpha: true,
        ...props.gl,
      }}
      camera={{
        position: [0, 0, 3],
        fov: 50,
        near: 0.1,
        far: 1000,
        ...props.camera,
      }}
      dpr={typeof window !== 'undefined' ? window.devicePixelRatio : 1}
    >
      <color attach="background" args={['#1a1a2e']} />
      <PerspectiveCamera makeDefault position={[0, 0, 3]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <Environment preset="sunset" />
      {children}
    </R3FCanvas>
  );
}
