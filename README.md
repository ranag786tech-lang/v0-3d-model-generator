# AI 3D Generator

A full-stack Next.js application for generating and editing 3D models using AI. Transform text descriptions and images into interactive 3D models, edit materials in real-time, and export to multiple formats.

## Features

- **Text-to-3D Generation**: Create 3D models from text descriptions using AI
- **Image-to-3D Conversion**: Convert 2D images into 3D models
- **Interactive 3D Viewer**: Browse and rotate models with Three.js and React Three Fiber
- **Material Editor**: Edit colors, metalness, roughness, and other material properties in real-time
- **Multi-Format Export**: Download models as GLB, GLTF, OBJ, or USDZ
- **Dark Modern UI**: Beautiful dark theme with cyan accents

## Tech Stack

- **Frontend**: Next.js 16, React 19, Tailwind CSS
- **3D Rendering**: Three.js, React Three Fiber, Drei
- **API Integration**: fal.ai (for AI 3D generation)
- **Storage**: Vercel Blob (for model caching)
- **UI Components**: shadcn/ui

## Project Structure

```
├── app/
│   ├── page.tsx              # Home/landing page
│   ├── generate/
│   │   └── page.tsx          # 3D generation workspace
│   ├── api/
│   │   ├── generate-3d/      # AI model generation API
│   │   ├── export-model/     # Model export API
│   │   └── upload/           # Image upload API
│   └── layout.tsx            # Root layout
├── components/
│   ├── 3d/                   # 3D viewer components
│   │   ├── Canvas.tsx
│   │   ├── Model.tsx
│   │   ├── Controls.tsx
│   │   └── ModelViewer.tsx
│   ├── editor/               # Material editor
│   │   └── MaterialEditor.tsx
│   ├── generation/           # Generation components
│   │   ├── GenerationForm.tsx
│   │   ├── GenerationProgress.tsx
│   │   └── PreviewGallery.tsx
│   └── export/               # Export components
│       └── ExportPanel.tsx
├── hooks/                    # Custom React hooks
│   ├── use3DModel.ts
│   ├── useMaterialEditor.ts
│   └── useGeneration.ts
└── lib/                      # Utilities
    ├── types.ts
    ├── api-client.ts
    └── model-export.ts
```

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Set up environment variables:
   ```bash
   # .env.local
   # Add any required API keys here
   ```

4. Run the development server:
   ```bash
   pnpm dev
   ```

5. Open [http://localhost:3001](http://localhost:3001) in your browser

## Usage

### Generate a 3D Model

1. Navigate to the `/generate` page
2. Choose between:
   - **Text to 3D**: Enter a text description of your desired model
   - **Image to 3D**: Upload an image to convert to 3D
3. Click "Generate 3D Model" and wait for the AI to create your model
4. Use the 3D viewer to inspect your model with rotation and zoom controls

### Edit Materials

1. Once a model is generated, use the Material Editor panel
2. Select different materials from the "Materials" tab
3. Adjust properties:
   - **Colors**: Base color and emissive color
   - **Properties**: Metalness and roughness sliders
4. Changes apply in real-time to the 3D viewer

### Export Your Model

1. In the Export Panel, choose your desired format:
   - **GLB**: Binary GLTF (recommended)
   - **GLTF**: JSON-based 3D format
   - **OBJ**: Universal 3D format
   - **USDZ**: Apple AR format
2. Enter a model name
3. Click "Download" to export

## API Endpoints

### POST /api/generate-3d
Generate a 3D model from text or image.

**Request:**
```
form-data:
- type: 'text' | 'image'
- prompt: string (for text)
- image: File (for image)
```

**Response:**
```json
{
  "id": "gen_xxx",
  "status": "processing|completed|failed",
  "glbUrl": "...",
  "progress": 0-100
}
```

### GET /api/generate-3d?id=gen_xxx
Poll generation status.

### POST /api/export-model
Export a model to different formats.

**Request:**
```json
{
  "glbUrl": "...",
  "format": "glb|gltf|obj|usdz",
  "modelName": "..."
}
```

### POST /api/upload
Upload an image for conversion.

## Future Enhancements

- User authentication and model history
- Save generation parameters and create variants
- Real-time collaboration
- Advanced model rigging and animation
- Marketplace for selling generated models
- Batch generation
- Advanced lighting controls
- Texture painting tools
- Model optimization and simplification

## Limitations

- AI generation quality depends on input descriptions
- Large models may take time to generate
- Some export formats may require server-side conversion
- Browser WebGL support required

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

## Support

For issues and questions, please open an issue on GitHub or visit the documentation.
