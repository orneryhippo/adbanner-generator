export type AspectRatio = '1:1' | '2:3' | '3:2' | '3:4' | '4:3' | '9:16' | '16:9' | '21:9';
export type ImageSize = '1K' | '2K' | '4K';

export interface BannerPreset {
  id: string;
  name: string;
  dimensions: string; // e.g., "300x250"
  aspectRatio: AspectRatio;
  description: string;
}

export interface GenerationConfig {
  productName: string;
  description: string;
  productUrl: string;
  aspectRatio: AspectRatio;
  imageSize: ImageSize;
}

export interface GeneratedImage {
  url: string; // Base64 data URL
  prompt: string;
  aspectRatio: AspectRatio;
  timestamp: number;
}
