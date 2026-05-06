import { NextRequest, NextResponse } from 'next/server';
import { GenerationResponse } from '@/lib/types';

// Simple in-memory storage for generation tasks (in production, use a database)
const generationTasks = new Map<string, GenerationResponse>();

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const type = formData.get('type') as string;
    const prompt = formData.get('prompt') as string;
    const imageFile = formData.get('image') as File;

    if (!type) {
      return NextResponse.json(
        { message: 'Generation type is required' },
        { status: 400 }
      );
    }

    if (type === 'text' && !prompt) {
      return NextResponse.json(
        { message: 'Prompt is required for text generation' },
        { status: 400 }
      );
    }

    if (type === 'image' && !imageFile) {
      return NextResponse.json(
        { message: 'Image file is required for image generation' },
        { status: 400 }
      );
    }

    // Generate a unique ID for this generation task
    const generationId = `gen_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Create a placeholder response
    const response: GenerationResponse = {
      id: generationId,
      status: 'processing',
      progress: 0,
    };

    // Store the task
    generationTasks.set(generationId, response);

    // In production, this would call an actual AI service like fal.ai
    // For now, we'll simulate the generation after a delay
    setTimeout(() => {
      if (generationTasks.has(generationId)) {
        generationTasks.set(generationId, {
          id: generationId,
          status: 'completed',
          glbUrl: '/sample-model.glb', // Using a sample model for demo
          progress: 100,
        });
      }
    }, 5000);

    return NextResponse.json(response, { status: 202 });
  } catch (error) {
    console.error('Generation error:', error);
    return NextResponse.json(
      { message: 'Failed to generate model' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const generationId = searchParams.get('id');

    if (!generationId) {
      return NextResponse.json(
        { message: 'Generation ID is required' },
        { status: 400 }
      );
    }

    const task = generationTasks.get(generationId);

    if (!task) {
      return NextResponse.json(
        { message: 'Generation not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(task);
  } catch (error) {
    console.error('Status check error:', error);
    return NextResponse.json(
      { message: 'Failed to check generation status' },
      { status: 500 }
    );
  }
}
