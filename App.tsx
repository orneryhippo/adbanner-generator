import React, { useState } from 'react';
import ControlPanel from './components/ControlPanel';
import BannerPreview from './components/BannerPreview';
import ApiKeyStatus from './components/ApiKeyStatus';
import { GenerationConfig, GeneratedImage, BannerPreset } from './types';
import { generateBanner, promptForApiKey, checkApiKey } from './services/geminiService';
import { Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [config, setConfig] = useState<GenerationConfig>({
    productName: '',
    description: '',
    productUrl: '',
    aspectRatio: '1:1',
    imageSize: '1K',
  });

  const [generatedImage, setGeneratedImage] = useState<GeneratedImage | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePresetSelect = (preset: BannerPreset) => {
    setConfig(prev => ({
      ...prev,
      aspectRatio: preset.aspectRatio,
    }));
  };

  const handleGenerate = async () => {
    setError(null);
    setIsGenerating(true);

    try {
      // Ensure key is selected before we start
      const hasKey = await checkApiKey();
      if (!hasKey) {
        await promptForApiKey();
        // Assume success or let the user try again
      }

      const image = await generateBanner(config);
      setGeneratedImage(image);
    } catch (err: any) {
      console.error("Generation failed", err);
      // If error is about entity not found (often 404 for missing key project), try prompt
      if (err.message && (err.message.includes("Requested entity was not found") || err.message.includes("403"))) {
        setError("Access denied. Please ensure you have selected a valid project with billing enabled.");
        await promptForApiKey(); // Retry mechanism prompt
      } else {
        setError(err.message || "An unexpected error occurred.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] text-slate-50 selection:bg-indigo-500/30">
      {/* Header */}
      <header className="bg-slate-800/80 backdrop-blur-lg border-b border-slate-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              AdGenius
            </h1>
          </div>
          <div className="flex items-center gap-4">
             <a 
               href="https://ai.google.dev/gemini-api/docs/billing" 
               target="_blank" 
               rel="noopener noreferrer"
               className="text-xs text-slate-400 hover:text-indigo-400 transition-colors hidden sm:block"
             >
               Billing Info
             </a>
            <ApiKeyStatus />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {error && (
          <div className="mb-6 bg-red-900/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg flex items-center justify-between animate-fade-in">
             <span>{error}</span>
             <button onClick={() => setError(null)} className="text-red-400 hover:text-white"><span className="sr-only">Dismiss</span>×</button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-140px)] min-h-[600px]">
          {/* Controls - 4 Columns */}
          <div className="lg:col-span-4 h-full">
            <ControlPanel 
              config={config} 
              setConfig={setConfig} 
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
              onPresetSelect={handlePresetSelect}
            />
          </div>

          {/* Preview - 8 Columns */}
          <div className="lg:col-span-8 h-full">
            <BannerPreview 
              image={generatedImage} 
              isGenerating={isGenerating} 
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
