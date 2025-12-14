import { AspectRatio, BannerPreset, ImageSize } from './types';

export const ASPECT_RATIOS: AspectRatio[] = [
  '1:1',
  '2:3',
  '3:2',
  '3:4',
  '4:3',
  '9:16',
  '16:9',
  '21:9',
];

export const IMAGE_SIZES: ImageSize[] = ['1K', '2K', '4K'];

export const BANNER_PRESETS: BannerPreset[] = [
  {
    id: 'medium-rect',
    name: 'Medium Rectangle',
    dimensions: '300x250',
    aspectRatio: '1:1', // Closest approx for generation, user would crop
    description: 'Standard ad unit, performs well on text-heavy pages.'
  },
  {
    id: 'leaderboard',
    name: 'Leaderboard',
    dimensions: '728x90',
    aspectRatio: '21:9', // Wide format
    description: 'Top of page banner, high visibility.'
  },
  {
    id: 'wide-skyscraper',
    name: 'Wide Skyscraper',
    dimensions: '160x600',
    aspectRatio: '9:16', // Tall format
    description: 'Sidebar ad unit, good for vertical space.'
  },
  {
    id: 'large-rect',
    name: 'Large Rectangle',
    dimensions: '336x280',
    aspectRatio: '4:3',
    description: 'Larger version of the medium rectangle.'
  },
  {
    id: 'mobile-banner',
    name: 'Mobile Banner',
    dimensions: '320x50',
    aspectRatio: '16:9',
    description: 'Standard mobile screen width banner.'
  },
  {
    id: 'half-page',
    name: 'Half Page',
    dimensions: '300x600',
    aspectRatio: '2:3', // or 9:16
    description: 'High impact sidebar unit.'
  },
];
