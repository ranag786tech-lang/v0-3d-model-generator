export interface Model3D {
  id: string;
  name: string;
  description: string;
  glbUrl: string;
  thumbnailUrl?: string;
  generatedAt: Date;
  prompt?: string;
  imageSource?: string;
  materials?: MaterialProperties[];
}

export interface MaterialProperties {
  name: string;
  color: string;
  metalness: number;
  roughness: number;
  emissive: string;
  emissiveIntensity: number;
}

export interface GenerationRequest {
  type: 'text' | 'image';
  prompt?: string;
  imageUrl?: string;
  imageFile?: File;
}

export interface GenerationResponse {
  id: string;
  status: 'processing' | 'completed' | 'failed';
  glbUrl?: string;
  error?: string;
  progress?: number;
}

export interface ExportOptions {
  format: 'glb' | 'gltf' | 'obj' | 'usdz';
  includeTextures: boolean;
  quality?: 'low' | 'medium' | 'high';
}

export interface CameraState {
  position: [number, number, number];
  target: [number, number, number];
  zoom: number;
}

export interface LightingState {
  intensity: number;
  position: [number, number, number];
  color: string;
}

export interface EditorState {
  model: Model3D | null;
  materials: MaterialProperties[];
  camera: CameraState;
  lighting: LightingState;
  isLoading: boolean;
  error: string | null;
}
