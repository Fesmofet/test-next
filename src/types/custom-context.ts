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
}

export interface CustomContext {
  host: string;
  userAgent: string;
  isBot: boolean;
  hostPreferences: HostPreferences;
  renderMode: 'ssr' | 'csr';
}

declare global {
  namespace Express {
    interface Request {
      customContext?: CustomContext;
    }
  }
}