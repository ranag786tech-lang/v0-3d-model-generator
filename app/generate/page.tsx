'use client';

import { useEffect, useState } from 'react';
import { use3DModel } from '@/hooks/use3DModel';
import { useMaterialEditor } from '@/hooks/useMaterialEditor';
import { useGeneration } from '@/hooks/useGeneration';
import { GenerationForm } from '@/components/generation/GenerationForm';
import { GenerationProgress } from '@/components/generation/GenerationProgress';
import { ModelViewer } from '@/components/3d/ModelViewer';
import { MaterialEditor } from '@/components/editor/MaterialEditor';
import { ExportPanel } from '@/components/export/ExportPanel';
import { downloadBlob } from '@/lib/model-export';
import { exportModel } from '@/lib/api-client';
import { Button } from '@/components/ui/button';

export default function GeneratePage() {
  const { model, loadModel } = use3DModel();
  const { isGenerating, generatedModel, progress, error, generate, reset } = useGeneration();
  const { materials, selectedMaterialIndex, updateMaterial, setSelectedMaterialIndex } = useMaterialEditor();
  const [detectedMaterials, setDetectedMaterials] = useState(false);

  const handleGenerate = async (request: any) => {
    reset();
    await generate(request);
  };

  useEffect(() => {
    if (generatedModel) {
      loadModel(generatedModel, 'Generated Model');
    }
  }, [generatedModel, loadModel]);

  const handleMaterialDetected = (mats: any[]) => {
    setDetectedMaterials(true);
  };

  const handleExport = async (format: 'glb' | 'gltf' | 'obj' | 'usdz') => {
    if (!model?.glbUrl) return;

    try {
      const blob = await exportModel(model.glbUrl, format, model.name);
      downloadBlob(blob, `${model.name}.${format}`);
    } catch (err) {
      console.error('Export failed:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-950">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-white mb-2">3D Model Generator</h1>
        <p className="text-gray-400 mb-8">Create stunning 3D models from text or images</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Input */}
          <div className="space-y-6">
            <GenerationForm isLoading={isGenerating} onGenerate={handleGenerate} />
            <GenerationProgress progress={progress} isGenerating={isGenerating} error={error} />

            {model && (
              <>
                <MaterialEditor
                  materials={materials}
                  selectedIndex={selectedMaterialIndex}
                  onMaterialChange={updateMaterial}
                  onSelectMaterial={setSelectedMaterialIndex}
                />
                <ExportPanel
                  modelUrl={model.glbUrl}
                  modelName={model.name}
                  onExport={handleExport}
                />
              </>
            )}
          </div>

          {/* Right Panel - 3D Viewer */}
          <div className="lg:col-span-2">
            {model ? (
              <div className="space-y-4">
                <div className="rounded-lg overflow-hidden" style={{ height: '600px' }}>
                  <ModelViewer
                    modelUrl={model.glbUrl}
                    materials={materials}
                    autoRotate={true}
                    onMaterialsDetected={handleMaterialDetected}
                  />
                </div>
                <Button
                  variant="outline"
                  onClick={() => {
                    // TODO: reset state
                  }}
                  className="w-full"
                >
                  Generate New Model
                </Button>
              </div>
            ) : (
              <div className="h-96 rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center border border-slate-700">
                <div className="text-center">
                  <p className="text-gray-400 mb-4">No model loaded yet</p>
                  <p className="text-sm text-gray-500">Generate a model to see it here</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
