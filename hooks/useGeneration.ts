'use client';

import { useState, useCallback } from 'react';
import { GenerationRequest, GenerationResponse } from '@/lib/types';
import { generate3DModel, pollGenerationStatus } from '@/lib/api-client';

export function useGeneration() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationId, setGenerationId] = useState<string | null>(null);
  const [generatedModel, setGeneratedModel] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(async (request: GenerationRequest) => {
    setIsGenerating(true);
    setError(null);
    setProgress(0);

    try {
      const response = await generate3DModel(request);
      setGenerationId(response.id);
      setProgress(10);

      // Poll for completion
      let completed = false;
      let attempts = 0;
      const maxAttempts = 120; // 5 minutes with 2.5 second intervals

      while (!completed && attempts < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 2500));
        attempts++;

        try {
          const status = await pollGenerationStatus(response.id);

          if (status.status === 'completed' && status.glbUrl) {
            setGeneratedModel(status.glbUrl);
            setProgress(100);
            completed = true;
          } else if (status.status === 'failed') {
            throw new Error(status.error || 'Generation failed');
          } else {
            // Update progress based on polling
            setProgress(Math.min(10 + (attempts / maxAttempts) * 80, 95));
          }
        } catch (err) {
          // Continue polling on error
          console.error('Polling error:', err);
        }
      }

      if (!completed) {
        throw new Error('Generation timeout');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(message);
      setGeneratedModel(null);
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const reset = useCallback(() => {
    setIsGenerating(false);
    setGenerationId(null);
    setGeneratedModel(null);
    setProgress(0);
    setError(null);
  }, []);

  return {
    isGenerating,
    generationId,
    generatedModel,
    progress,
    error,
    generate,
    reset,
  };
}
