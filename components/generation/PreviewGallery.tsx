'use client';

import { Model3D } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Trash2, Download } from 'lucide-react';

interface PreviewGalleryProps {
  models: Model3D[];
  onSelect: (model: Model3D) => void;
  onDelete: (modelId: string) => void;
  onExport: (model: Model3D) => void;
}

export function PreviewGallery({
  models,
  onSelect,
  onDelete,
  onExport,
}: PreviewGalleryProps) {
  if (models.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-gray-400">No generated models yet. Create one to get started!</p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-white">Generated Models</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {models.map(model => (
          <Card
            key={model.id}
            className="p-4 cursor-pointer hover:border-cyan-500/50 transition-colors"
            onClick={() => onSelect(model)}
          >
            <div className="aspect-square bg-slate-700 rounded-lg mb-4 flex items-center justify-center">
              <div className="text-center">
                <p className="text-sm text-gray-400">{model.name}</p>
              </div>
            </div>
            <p className="font-semibold text-white truncate mb-2">{model.name}</p>
            <p className="text-xs text-gray-400 mb-4 line-clamp-2">{model.description || model.prompt}</p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onExport(model);
                }}
                className="flex-1 gap-1"
              >
                <Download className="w-3 h-3" />
                Export
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(model.id);
                }}
                className="text-red-400 hover:text-red-300 gap-1"
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
