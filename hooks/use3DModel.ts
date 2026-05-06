'use client';

import { useState, useCallback } from 'react';
import { Model3D } from '@/lib/types';

export function use3DModel() {
  const [model, setModel] = useState<Model3D | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadModel = useCallback(async (glbUrl: string, name: string = 'Model') => {
    setIsLoading(true);
    setError(null);

    try {
      const newModel: Model3D = {
        id: `model_${Date.now()}`,
        name,
        description: '',
        glbUrl,
        generatedAt: new Date(),
      };

      setModel(newModel);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load model');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearModel = useCallback(() => {
    setModel(null);
    setError(null);
  }, []);

  const updateModel = useCallback((updates: Partial<Model3D>) => {
    setModel(prev => prev ? { ...prev, ...updates } : null);
  }, []);

  return {
    model,
    isLoading,
    error,
    loadModel,
    clearModel,
    updateModel,
  };
}
