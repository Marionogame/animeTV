// AnimeTV Type Definitions
export interface IChannel {
  id: string;
  name: string;
  url: string;
  logo: string;
  description?: string;
  isActive: boolean;
}

export interface IStream {
  id: string;
  title: string;
  episode?: string;
  thumbnail: string;
  streamUrl: string;
  duration?: string;
  description?: string;
}

export interface IFocusable {
  isFocused: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
}

// Navigation Types
export type RootStackParamList = {
  Main: undefined;
  Channel: { channel: IChannel };
  Player: { stream: IStream };
};

// TV Remote Event Types
export interface ITVRemoteEvent {
  eventType: 'up' | 'down' | 'left' | 'right' | 'select' | 'menu' | 'playPause';
  eventKeyAction?: number;
} 