import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { glbUrl, format, modelName } = await request.json();

    if (!glbUrl || !format) {
      return NextResponse.json(
        { message: 'glbUrl and format are required' },
        { status: 400 }
      );
    }

    // Fetch the GLB model
    const modelResponse = await fetch(glbUrl);
    if (!modelResponse.ok) {
      throw new Error('Failed to fetch model');
    }

    const modelBuffer = await modelResponse.arrayBuffer();

    // For now, we only support direct GLB/GLTF download
    // In production, you'd use libraries like three.js or gltf-transform for format conversion
    if (format !== 'glb' && format !== 'gltf') {
      return NextResponse.json(
        { message: `Format ${format} is not yet supported. Download as GLB and convert using external tools.` },
        { status: 400 }
      );
    }

    const filename = `${modelName || 'model'}.${format === 'gltf' ? 'gltf' : 'glb'}`;

    return new NextResponse(modelBuffer, {
      headers: {
        'Content-Type': format === 'glb' ? 'model/gltf-binary' : 'model/gltf+json',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-cache',
      },
    });
  } catch (error) {
    console.error('Export error:', error);
    return NextResponse.json(
      { message: 'Failed to export model' },
      { status: 500 }
    );
  }
}
