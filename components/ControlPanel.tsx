import React from 'react';
import { AspectRatio, ImageSize, GenerationConfig, BannerPreset } from '../types';
import { ASPECT_RATIOS, IMAGE_SIZES, BANNER_PRESETS } from '../constants';
import { Settings2, Link as LinkIcon, Box, FileText, Wand2 } from 'lucide-react';

interface ControlPanelProps {
  config: GenerationConfig;
  setConfig: React.Dispatch<React.SetStateAction<GenerationConfig>>;
  onGenerate: () => void;
  isGenerating: boolean;
  onPresetSelect: (preset: BannerPreset) => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  config,
  setConfig,
  onGenerate,
  isGenerating,
  onPresetSelect
}) => {
  const handleChange = (field: keyof GenerationConfig, value: string) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-700 h-full flex flex-col">
      <div className="mb-6 flex items-center gap-2 border-b border-slate-700 pb-4">
        <Settings2 className="w-5 h-5 text-indigo-400" />
        <h2 className="text-xl font-semibold text-white">Configuration</h2>
      </div>

      <div className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        
        {/* Product Info Section */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1 flex items-center gap-2">
              <Box className="w-4 h-4" /> Product Name
            </label>
            <input
              type="text"
              value={config.productName}
              onChange={(e) => handleChange('productName', e.target.value)}
              placeholder="e.g. SuperNova Energy Drink"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1 flex items-center gap-2">
              <FileText className="w-4 h-4" /> Description
            </label>
            <textarea
              value={config.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Describe the key features, mood, and target audience..."
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[100px] transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1 flex items-center gap-2">
              <LinkIcon className="w-4 h-4" /> Product URL (Optional)
            </label>
            <input
              type="url"
              value={config.productUrl}
              onChange={(e) => handleChange('productUrl', e.target.value)}
              placeholder="https://example.com/product"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
            <p className="text-xs text-slate-500 mt-1">Providing a URL helps the AI understand the product context.</p>
          </div>
        </div>

        <hr className="border-slate-700" />

        {/* Quick Presets */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Standard Ad Sizes</label>
          <div className="grid grid-cols-2 gap-2">
            {BANNER_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => onPresetSelect(preset)}
                className="text-left px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors border border-transparent hover:border-slate-500 focus:outline-none focus:border-indigo-500 group"
              >
                <div className="text-sm font-medium text-white group-hover:text-indigo-300">{preset.name}</div>
                <div className="text-xs text-slate-400">{preset.dimensions}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Advanced Settings */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Aspect Ratio</label>
            <select
              value={config.aspectRatio}
              onChange={(e) => handleChange('aspectRatio', e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {ASPECT_RATIOS.map(ratio => (
                <option key={ratio} value={ratio}>{ratio}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Resolution</label>
            <select
              value={config.imageSize}
              onChange={(e) => handleChange('imageSize', e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {IMAGE_SIZES.map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-700">
        <button
          onClick={onGenerate}
          disabled={isGenerating || !config.productName}
          className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold text-white transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
            isGenerating || !config.productName
              ? 'bg-slate-600 cursor-not-allowed opacity-50'
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/20'
          }`}
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Generating...
            </>
          ) : (
            <>
              <Wand2 className="w-5 h-5" />
              Generate Banner
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
