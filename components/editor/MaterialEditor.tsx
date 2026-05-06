'use client';

import { MaterialProperties } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface MaterialEditorProps {
  materials: MaterialProperties[];
  selectedIndex: number;
  onMaterialChange: (index: number, updates: Partial<MaterialProperties>) => void;
  onSelectMaterial: (index: number) => void;
}

export function MaterialEditor({
  materials,
  selectedIndex,
  onMaterialChange,
  onSelectMaterial,
}: MaterialEditorProps) {
  const selectedMaterial = materials[selectedIndex];

  if (!selectedMaterial) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Material Editor</CardTitle>
          <CardDescription>No materials available</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Material Editor</CardTitle>
        <CardDescription>Edit material properties</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Tabs defaultValue="colors" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="colors">Colors</TabsTrigger>
            <TabsTrigger value="properties">Properties</TabsTrigger>
            <TabsTrigger value="materials">Materials</TabsTrigger>
          </TabsList>

          <TabsContent value="colors" className="space-y-4">
            <div className="space-y-2">
              <Label>Base Color</Label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={selectedMaterial.color}
                  onChange={e =>
                    onMaterialChange(selectedIndex, { color: e.target.value })
                  }
                  className="w-12 h-10 rounded cursor-pointer"
                />
                <Input
                  value={selectedMaterial.color}
                  onChange={e =>
                    onMaterialChange(selectedIndex, { color: e.target.value })
                  }
                  className="flex-1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Emissive Color</Label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={selectedMaterial.emissive}
                  onChange={e =>
                    onMaterialChange(selectedIndex, { emissive: e.target.value })
                  }
                  className="w-12 h-10 rounded cursor-pointer"
                />
                <Input
                  value={selectedMaterial.emissive}
                  onChange={e =>
                    onMaterialChange(selectedIndex, { emissive: e.target.value })
                  }
                  className="flex-1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>
                Emissive Intensity: {selectedMaterial.emissiveIntensity.toFixed(2)}
              </Label>
              <Slider
                value={[selectedMaterial.emissiveIntensity]}
                onValueChange={([value]) =>
                  onMaterialChange(selectedIndex, { emissiveIntensity: value })
                }
                min={0}
                max={2}
                step={0.01}
              />
            </div>
          </TabsContent>

          <TabsContent value="properties" className="space-y-4">
            <div className="space-y-2">
              <Label>
                Metalness: {selectedMaterial.metalness.toFixed(2)}
              </Label>
              <Slider
                value={[selectedMaterial.metalness]}
                onValueChange={([value]) =>
                  onMaterialChange(selectedIndex, { metalness: value })
                }
                min={0}
                max={1}
                step={0.01}
              />
            </div>

            <div className="space-y-2">
              <Label>
                Roughness: {selectedMaterial.roughness.toFixed(2)}
              </Label>
              <Slider
                value={[selectedMaterial.roughness]}
                onValueChange={([value]) =>
                  onMaterialChange(selectedIndex, { roughness: value })
                }
                min={0}
                max={1}
                step={0.01}
              />
            </div>
          </TabsContent>

          <TabsContent value="materials" className="space-y-3">
            <div className="space-y-2">
              <Label>Material</Label>
              <div className="grid grid-cols-1 gap-2">
                {materials.map((mat, idx) => (
                  <Button
                    key={idx}
                    variant={selectedIndex === idx ? 'default' : 'outline'}
                    onClick={() => onSelectMaterial(idx)}
                    className="justify-start"
                  >
                    {mat.name}
                  </Button>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
