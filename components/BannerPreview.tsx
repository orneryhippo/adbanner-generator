import React, { useState } from 'react';
import { GeneratedImage } from '../types';
import { Download, ExternalLink, Maximize2, X } from 'lucide-react';

interface BannerPreviewProps {
  image: GeneratedImage | null;
  isGenerating: boolean;
}

const BannerPreview: React.FC<BannerPreviewProps> = ({ image, isGenerating }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleDownload = () => {
    if (!image) return;
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `ad-banner-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const FullscreenModal = () => {
    if (!isFullscreen || !image) return null;
    return (
      <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
        <button 
          onClick={() => setIsFullscreen(false)}
          className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
        >
          <X className="w-8 h-8" />
        </button>
        <img 
          src={image.url} 
          alt="Generated Banner Fullscreen" 
          className="max-w-full max-h-full object-contain shadow-2xl"
        />
      </div>
    );
  };

  return (
    <div className="bg-slate-800 rounded-xl shadow-xl border border-slate-700 h-full flex flex-col overflow-hidden relative">
      <FullscreenModal />
      
      <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800/50">
        <h2 className="text-lg font-semibold text-white">Preview</h2>
        {image && (
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsFullscreen(true)}
              className="p-2 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-white transition-colors"
              title="View Fullscreen"
            >
              <Maximize2 className="w-5 h-5" />
            </button>
            <button 
              onClick={handleDownload}
              className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-sm font-medium text-white transition-colors"
            >
              <Download className="w-4 h-4" /> Download
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 bg-slate-900/50 p-6 flex items-center justify-center relative overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-10" 
             style={{ 
               backgroundImage: 'linear-gradient(#475569 1px, transparent 1px), linear-gradient(90deg, #475569 1px, transparent 1px)', 
               backgroundSize: '20px 20px' 
             }}
        ></div>

        {isGenerating ? (
          <div className="text-center z-10 animate-pulse">
            <div className="w-16 h-16 mx-auto mb-4 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
            <p className="text-slate-400 font-medium">Creating masterpiece...</p>
            <p className="text-slate-500 text-sm mt-2">This may take a few seconds</p>
          </div>
        ) : image ? (
          <div className="relative z-10 max-w-full max-h-full flex flex-col items-center">
             <img 
              src={image.url} 
              alt="Generated Banner" 
              className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl border border-slate-700"
            />
            <div className="mt-4 flex gap-4 text-xs text-slate-500 font-mono">
               <span className="bg-slate-800 px-2 py-1 rounded border border-slate-700">Aspect Ratio: {image.aspectRatio}</span>
            </div>
          </div>
        ) : (
          <div className="text-center z-10 max-w-sm">
            <div className="w-20 h-20 bg-slate-800 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg border border-slate-700 rotate-3">
              <ExternalLink className="w-10 h-10 text-slate-500" />
            </div>
            <h3 className="text-xl font-medium text-white mb-2">Ready to Generate</h3>
            <p className="text-slate-400">
              Enter your product details on the left and select a size to create professional banner ads in seconds.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BannerPreview;
