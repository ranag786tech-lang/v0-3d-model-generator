'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface GenerationProgressProps {
  progress: number;
  isGenerating: boolean;
  error?: string | null;
}

export function GenerationProgress({
  progress,
  isGenerating,
  error,
}: GenerationProgressProps) {
  if (!isGenerating && !error && progress === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Generation Status</CardTitle>
        <CardDescription>
          {isGenerating ? 'Generating your 3D model...' : 'Generation complete'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {isGenerating && (
          <>
            <Progress value={progress} className="h-2" />
            <p className="text-sm text-gray-600">{Math.round(progress)}% complete</p>
          </>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            <p className="font-semibold">Error</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {!isGenerating && !error && progress === 100 && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
            <p className="font-semibold">Success!</p>
            <p className="text-sm">Your 3D model is ready</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
