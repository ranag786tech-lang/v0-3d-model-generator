'use client';

import { useRef, useState } from 'react';
import { GenerationRequest } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface GenerationFormProps {
  isLoading: boolean;
  onGenerate: (request: GenerationRequest) => void;
}

export function GenerationForm({ isLoading, onGenerate }: GenerationFormProps) {
  const [textPrompt, setTextPrompt] = useState('');
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTextGenerate = () => {
    if (textPrompt.trim()) {
      onGenerate({
        type: 'text',
        prompt: textPrompt,
      });
    }
  };

  const handleImageGenerate = () => {
    if (selectedImage) {
      onGenerate({
        type: 'image',
        imageFile: selectedImage,
      });
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = e => {
        setPreviewUrl(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Generate 3D Model</CardTitle>
        <CardDescription>Create a 3D model from text or image</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="text" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="text">Text to 3D</TabsTrigger>
            <TabsTrigger value="image">Image to 3D</TabsTrigger>
          </TabsList>

          <TabsContent value="text" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="prompt">Describe your 3D model</Label>
              <Textarea
                id="prompt"
                placeholder="e.g., A wooden chair with leather seat, modern design..."
                value={textPrompt}
                onChange={e => setTextPrompt(e.target.value)}
                disabled={isLoading}
                className="min-h-32"
              />
            </div>
            <Button
              onClick={handleTextGenerate}
              disabled={isLoading || !textPrompt.trim()}
              className="w-full"
              size="lg"
            >
              {isLoading ? 'Generating...' : 'Generate 3D Model'}
            </Button>
          </TabsContent>

          <TabsContent value="image" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="image">Upload Image</Label>
              <div className="border-2 border-dashed rounded-lg p-6 text-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
                {previewUrl ? (
                  <div className="space-y-4">
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="max-h-40 mx-auto rounded"
                    />
                    <Button
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isLoading}
                    >
                      Change Image
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isLoading}
                  >
                    Click to upload image
                  </Button>
                )}
              </div>
            </div>
            <Button
              onClick={handleImageGenerate}
              disabled={isLoading || !selectedImage}
              className="w-full"
              size="lg"
            >
              {isLoading ? 'Generating...' : 'Generate from Image'}
            </Button>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
