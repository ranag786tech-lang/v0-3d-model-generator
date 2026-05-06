import { GenerationRequest, GenerationResponse } from './types';

export async function generate3DModel(
  request: GenerationRequest
): Promise<GenerationResponse> {
  const formData = new FormData();
  
  if (request.type === 'text' && request.prompt) {
    formData.append('type', 'text');
    formData.append('prompt', request.prompt);
  } else if (request.type === 'image' && request.imageFile) {
    formData.append('type', 'image');
    formData.append('image', request.imageFile);
  } else {
    throw new Error('Invalid generation request');
  }

  const response = await fetch('/api/generate-3d', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to generate 3D model');
  }

  return response.json();
}

export async function pollGenerationStatus(
  generationId: string
): Promise<GenerationResponse> {
  const response = await fetch(`/api/generate-3d?id=${generationId}`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch generation status');
  }

  return response.json();
}

export async function exportModel(
  glbUrl: string,
  format: 'glb' | 'gltf' | 'obj' | 'usdz',
  modelName: string
): Promise<Blob> {
  const response = await fetch('/api/export-model', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      glbUrl,
      format,
      modelName,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to export model');
  }

  return response.blob();
}

export async function uploadImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch('/api/upload', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to upload image');
  }

  const data = await response.json();
  return data.url;
}
