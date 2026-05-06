import { ExportOptions } from './types';

export async function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function fetchAndConvertModel(
  glbUrl: string,
  targetFormat: 'glb' | 'gltf' | 'obj' | 'usdz'
): Promise<Blob> {
  // This will be handled by the backend API
  // The server will use libraries like three.js or open3d to convert
  const response = await fetch(glbUrl);
  if (!response.ok) throw new Error('Failed to fetch model');
  
  return response.blob();
}

export function generateExportFilename(
  modelName: string,
  format: ExportOptions['format']
): string {
  const timestamp = new Date().toISOString().split('T')[0];
  return `${modelName}-${timestamp}.${format === 'gltf' ? 'gltf' : format}`;
}

export async function prepareModelForExport(
  glbUrl: string,
  options: ExportOptions
): Promise<Blob> {
  // Fetch the GLB model
  const response = await fetch(glbUrl);
  if (!response.ok) throw new Error('Failed to fetch model for export');

  // For basic GLB export, just return the blob as-is
  // More complex conversions (OBJ, USDZ) would be handled server-side
  if (options.format === 'glb' || options.format === 'gltf') {
    return response.blob();
  }

  // For other formats, this would be handled by server-side conversion
  throw new Error(`Format ${options.format} requires server-side conversion`);
}

export const MODEL_FORMATS = {
  glb: {
    mimeType: 'model/gltf-binary',
    extension: 'glb',
    label: 'GLB (Binary)',
  },
  gltf: {
    mimeType: 'model/gltf+json',
    extension: 'gltf',
    label: 'glTF (JSON)',
  },
  obj: {
    mimeType: 'text/plain',
    extension: 'obj',
    label: 'OBJ + MTL',
  },
  usdz: {
    mimeType: 'model/vnd.usdz+zip',
    extension: 'usdz',
    label: 'USDZ (Apple AR)',
  },
} as const;
