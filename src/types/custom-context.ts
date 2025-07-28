import { RenderStrategy } from '../services/render-strategy';

export interface HostPreferences {
  theme: string;
  layout: string;
  features: string[];
  branding: {
    logo: string;
    primaryColor: string;
    secondaryColor: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  performance?: {
    enableStreaming?: boolean;
    enablePreloading?: boolean;
    cacheStrategy?: 'aggressive' | 'conservative' | 'none';
  };
}

export interface CustomContext {
  host: string;
  userAgent: string;
  isBot: boolean;
  hostPreferences: HostPreferences;
  renderStrategy: RenderStrategy;
  path: string;
  timestamp: number;
  requestId: string;
}

declare global {
  namespace Express {
    interface Request {
      customContext?: CustomContext;
    }
  }
}