import { IChannel } from '../types';

export const DEFAULT_CHANNELS: IChannel[] = [
  {
    id: 'anime1-me',
    name: 'Anime1.me',
    url: 'https://anime1.me/',
    logo: '', // TODO: Add logo asset
    description: '動畫線上看 - Latest anime episodes and series',
    isActive: true,
  },
  // Future channels can be added here
  {
    id: 'placeholder-2',
    name: 'Coming Soon',
    url: '',
    logo: '',
    description: 'More anime sources coming soon',
    isActive: false,
  },
];

export const TV_CONSTANTS = {
  FOCUS_BORDER_WIDTH: 4,
  FOCUS_BORDER_COLOR: '#00BFFF', // DeepSkyBlue for high TV contrast
  CARD_MIN_SIZE: 48, // Minimum touch target for TV
  SAFE_AREA_MARGIN: 48, // TV overscan safe area
  GRID_COLUMNS: 2, // Channels per row on TV
  FONT_SIZE_MIN: 18, // Minimum TV readable font size
} as const; 