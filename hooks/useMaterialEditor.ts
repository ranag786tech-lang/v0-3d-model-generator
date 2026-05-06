'use client';

import { useState, useCallback } from 'react';
import { MaterialProperties } from '@/lib/types';

export function useMaterialEditor(initialMaterials: MaterialProperties[] = []) {
  const [materials, setMaterials] = useState<MaterialProperties[]>(initialMaterials);
  const [selectedMaterialIndex, setSelectedMaterialIndex] = useState(0);

  const updateMaterial = useCallback((index: number, updates: Partial<MaterialProperties>) => {
    setMaterials(prev => {
      const newMaterials = [...prev];
      newMaterials[index] = { ...newMaterials[index], ...updates };
      return newMaterials;
    });
  }, []);

  const updateSelectedMaterial = useCallback((updates: Partial<MaterialProperties>) => {
    updateMaterial(selectedMaterialIndex, updates);
  }, [selectedMaterialIndex, updateMaterial]);

  const resetMaterials = useCallback(() => {
    setMaterials(initialMaterials);
  }, [initialMaterials]);

  const getSelectedMaterial = useCallback(() => {
    return materials[selectedMaterialIndex];
  }, [materials, selectedMaterialIndex]);

  return {
    materials,
    selectedMaterialIndex,
    setSelectedMaterialIndex,
    updateMaterial,
    updateSelectedMaterial,
    resetMaterials,
    getSelectedMaterial,
  };
}
