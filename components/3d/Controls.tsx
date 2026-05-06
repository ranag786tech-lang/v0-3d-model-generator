'use client';

import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import { OrbitControls as OrbitControlsImpl } from 'three/examples/jsm/controls/OrbitControls';

interface ControlsProps {
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  enableZoom?: boolean;
  enablePan?: boolean;
  minDistance?: number;
  maxDistance?: number;
}

export function Controls({
  autoRotate = false,
  autoRotateSpeed = 4,
  enableZoom = true,
  enablePan = true,
  minDistance = 1,
  maxDistance = 20,
}: ControlsProps) {
  const { camera, gl } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  useEffect(() => {
    const controls = new OrbitControlsImpl(camera, gl.domElement);
    
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = autoRotateSpeed;
    controls.enableZoom = enableZoom;
    controls.enablePan = enablePan;
    controls.minDistance = minDistance;
    controls.maxDistance = maxDistance;
    
    controlsRef.current = controls;

    const handleMouseMove = () => {
      controls.autoRotate = false;
    };

    gl.domElement.addEventListener('mousedown', handleMouseMove);

    return () => {
      gl.domElement.removeEventListener('mousedown', handleMouseMove);
      controls.dispose();
    };
  }, [camera, gl, autoRotate, autoRotateSpeed, enableZoom, enablePan, minDistance, maxDistance]);

  return null;
}
