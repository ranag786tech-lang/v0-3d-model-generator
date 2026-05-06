'use client';

import Link from 'next/link';
import { ArrowRight, Cube, Zap, Download, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cube className="w-6 h-6 text-cyan-400" />
            <span className="text-xl font-bold text-white">3D Generator</span>
          </div>
          <Link href="/generate">
            <Button className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold">
              Start Creating
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        {/* Gradient Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center max-w-4xl">
          <div className="inline-block mb-6 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full">
            <span className="text-sm font-semibold text-cyan-300">AI-Powered 3D Generation</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Transform Ideas Into
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
              3D Models Instantly
            </span>
          </h1>

          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Generate stunning 3D models from text descriptions or images using cutting-edge AI. Edit materials, customize designs, and export to your favorite formats.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/generate">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-black font-bold text-lg px-8 gap-2">
                <Sparkles className="w-5 h-5" />
                Start Generating
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10 text-lg px-8">
              View Examples
            </Button>
          </div>

          {/* Feature Pills */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
            <div className="px-4 py-2 bg-slate-800/50 rounded-lg border border-slate-700/50 text-sm text-gray-300">
              ✨ Text to 3D &amp; Image to 3D
            </div>
            <div className="px-4 py-2 bg-slate-800/50 rounded-lg border border-slate-700/50 text-sm text-gray-300">
              🎨 Real-time Material Editing
            </div>
            <div className="px-4 py-2 bg-slate-800/50 rounded-lg border border-slate-700/50 text-sm text-gray-300">
              📥 Multiple Export Formats
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-white text-center mb-4">Powerful Features</h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Everything you need to create professional 3D models with ease
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Sparkles,
                title: 'AI Generation',
                description: 'Generate models from text descriptions or upload images'
              },
              {
                icon: Cube,
                title: '3D Viewer',
                description: 'Interactive 3D preview with full rotation and zoom controls'
              },
              {
                icon: Zap,
                title: 'Material Editor',
                description: 'Edit colors, metalness, roughness, and more in real-time'
              },
              {
                icon: Download,
                title: 'Multi-Format Export',
                description: 'Download as GLB, GLTF, OBJ, or USDZ formats'
              }
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-lg border border-slate-700/50 bg-slate-800/30 hover:border-cyan-500/30 transition-colors">
                <feature.icon className="w-10 h-10 text-cyan-400 mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Create?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Start generating amazing 3D models right now. No credit card required.
          </p>
          <Link href="/generate">
            <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold text-lg px-12">
              Start Creating Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 py-8 bg-slate-950/50">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>Built with Next.js, Three.js, and AI. © 2026 AI 3D Generator</p>
        </div>
      </footer>
    </main>
  );
}
