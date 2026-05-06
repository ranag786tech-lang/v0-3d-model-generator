'use client';

import { useState } from 'react';
import { ExportOptions, MODEL_FORMATS } from '@/lib/model-export';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

interface ExportPanelProps {
  modelUrl?: string;
  modelName?: string;
  onExport: (format: 'glb' | 'gltf' | 'obj' | 'usdz', options?: Partial<ExportOptions>) => void;
  isExporting?: boolean;
}

export function ExportPanel({
  modelUrl,
  modelName = 'model',
  onExport,
  isExporting = false,
}: ExportPanelProps) {
  const [selectedFormat, setSelectedFormat] = useState<'glb' | 'gltf' | 'obj' | 'usdz'>('glb');
  const [exportName, setExportName] = useState(modelName);
  const [includeTextures, setIncludeTextures] = useState(true);
  const [quality, setQuality] = useState<'medium'>('medium');

  const handleExport = () => {
    onExport(selectedFormat, {
      format: selectedFormat,
      includeTextures,
      quality,
    });
  };

  const formatInfo = MODEL_FORMATS[selectedFormat];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Export Model</CardTitle>
        <CardDescription>Download your 3D model in various formats</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="model-name">Model Name</Label>
          <Input
            id="model-name"
            value={exportName}
            onChange={e => setExportName(e.target.value)}
            placeholder="My awesome model"
            disabled={isExporting}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="format">Export Format</Label>
          <Select value={selectedFormat} onValueChange={(value: any) => setSelectedFormat(value)}>
            <SelectTrigger id="format" disabled={isExporting}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(MODEL_FORMATS).map(([key, { label }]) => (
                <SelectItem key={key} value={key}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-sm text-gray-500">
            {formatInfo?.label}
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="textures"
              checked={includeTextures}
              onCheckedChange={(checked) => setIncludeTextures(checked as boolean)}
              disabled={isExporting}
            />
            <Label htmlFor="textures" className="cursor-pointer">
              Include Textures
            </Label>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quality">Quality</Label>
            <Select value={quality} onValueChange={(value: any) => setQuality(value)} disabled={isExporting}>
              <SelectTrigger id="quality">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low (smaller file)</SelectItem>
                <SelectItem value="medium">Medium (balanced)</SelectItem>
                <SelectItem value="high">High (best quality)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          onClick={handleExport}
          disabled={!modelUrl || isExporting}
          className="w-full"
          size="lg"
        >
          {isExporting ? 'Exporting...' : `Download as ${selectedFormat.toUpperCase()}`}
        </Button>

        {selectedFormat === 'obj' || selectedFormat === 'usdz' ? (
          <p className="text-sm text-yellow-600 bg-yellow-50 p-3 rounded">
            Note: {selectedFormat === 'obj' ? 'OBJ' : 'USDZ'} conversion is available through server-side processing. Please use GLB for direct download.
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
