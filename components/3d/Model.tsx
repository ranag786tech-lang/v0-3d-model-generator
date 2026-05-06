'use client';

import { useEffect, useRef, useState } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { MaterialProperties } from '@/lib/types';

interface ModelProps {
  url: string;
  materials?: MaterialProperties[];
  scale?: number;
  rotation?: [number, number, number];
  position?: [number, number, number];
  onMaterialsDetected?: (materials: MaterialProperties[]) => void;
}

export function Model({
  url,
  materials = [],
  scale = 1,
  rotation = [0, 0, 0],
  position = [0, 0, 0],
  onMaterialsDetected,
}: ModelProps) {
  const { scene } = useGLTF(url);
  const modelRef = useRef<THREE.Group>(null);
  const [detectedMaterials, setDetectedMaterials] = useState<MaterialProperties[]>([]);

  useEffect(() => {
    if (!modelRef.current) return;

    // Clone the scene to avoid mutations
    const clonedScene = scene.clone();
    const detectedMats: MaterialProperties[] = [];

    // Traverse and detect materials
    clonedScene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const mat = child.material as THREE.MeshStandardMaterial;
        
        if (mat && !detectedMats.some(m => m.name === child.name)) {
          detectedMats.push({
            name: child.name || `Material_${detectedMats.length}`,
            color: mat.color?.getHexString ? `#${mat.color.getHexString()}` : '#ffffff',
            metalness: mat.metalness ?? 0,
            roughness: mat.roughness ?? 0.5,
            emissive: mat.emissive?.getHexString ? `#${mat.emissive.getHexString()}` : '#000000',
            emissiveIntensity: mat.emissiveIntensity ?? 0,
          });
        }
      }
    });

    setDetectedMaterials(detectedMats);
    if (onMaterialsDetected) {
      onMaterialsDetected(detectedMats);
    }

    // Apply custom materials if provided
    clonedScene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const customMat = materials.find(m => m.name === child.name);
        
        if (customMat && child.material instanceof THREE.MeshStandardMaterial) {
          child.material.color.set(customMat.color);
          child.material.metalness = customMat.metalness;
          child.material.roughness = customMat.roughness;
          child.material.emissive.set(customMat.emissive);
          child.material.emissiveIntensity = customMat.emissiveIntensity;
          child.material.needsUpdate = true;
        }
      }
    });

    modelRef.current.clear();
    modelRef.current.add(clonedScene);
  }, [url, materials, scene]);

  return (
    <group ref={modelRef} scale={scale} rotation={rotation} position={position} />
  );
}

useGLTF.preload = (url: string) => {
  useGLTF.preload(url);
};
