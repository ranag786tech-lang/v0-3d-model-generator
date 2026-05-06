'use client';

import { Suspense } from 'react';
import { Canvas } from './Canvas';
import { Model } from './Model';
import { Controls } from './Controls';
import { MaterialProperties } from '@/lib/types';

interface ModelViewerProps {
  modelUrl: string;
  materials?: MaterialProperties[];
  autoRotate?: boolean;
  onMaterialsDetected?: (materials: MaterialProperties[]) => void;
  scale?: number;
}

function ModelViewerContent({
  modelUrl,
  materials,
  autoRotate,
  onMaterialsDetected,
  scale,
}: ModelViewerProps) {
  return (
    <Canvas className="h-full w-full">
      <Controls autoRotate={autoRotate} />
      <Suspense fallback={null}>
        <Model
          url={modelUrl}
          materials={materials}
          scale={scale}
          onMaterialsDetected={onMaterialsDetected}
        />
      </Suspense>
    </Canvas>
  );
}

export function ModelViewer(props: ModelViewerProps) {
  return (
    <div className="h-full w-full rounded-lg overflow-hidden bg-gradient-to-br from-slate-900 to-slate-950">
      <Suspense
        fallback={
          <div className="h-full w-full flex items-center justify-center">
            <div className="text-gray-400">Loading 3D model...</div>
          </div>
        }
      >
        <ModelViewerContent {...props} />
      </Suspense>
    </div>
  );
}
