import { HostPreferences } from '../types/custom-context';

export interface AppConfig {
  server: {
    port: number;
    hostname: string;
    isDevelopment: boolean;
  };
  cache: {
    ttl: number;
    maxSize: number;
  };
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    defaultKeywords: string[];
  };
  features: {
    analytics: boolean;
    botDetection: boolean;
    hostCustomization: boolean;
    middleware: boolean;
  };
  security: {
    enableSecurityHeaders: boolean;
    enableCors: boolean;
    allowedOrigins: string[];
  };
}

export class ConfigManager {
  private static instance: ConfigManager;
  private config: AppConfig;

  private constructor() {
    this.config = this.loadConfig();
  }

  static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager();
    }
    return ConfigManager.instance;
  }

  private loadConfig(): AppConfig {
    return {
      server: {
        port: parseInt(process.env.PORT || '3000', 10),
        hostname: process.env.HOSTNAME || 'localhost',
        isDevelopment: process.env.NODE_ENV !== 'production'
      },
      cache: {
        ttl: parseInt(process.env.CACHE_TTL || '300000', 10), // 5 minutes
        maxSize: parseInt(process.env.CACHE_MAX_SIZE || '1000', 10)
      },
      seo: {
        defaultTitle: process.env.DEFAULT_TITLE || 'Waivio Next',
        defaultDescription: process.env.DEFAULT_DESCRIPTION || 'Next.js application with multi-tenant support',
        defaultKeywords: (process.env.DEFAULT_KEYWORDS || 'waivio,nextjs,multi-tenant').split(',')
      },
      features: {
        analytics: process.env.ENABLE_ANALYTICS !== 'false',
        botDetection: process.env.ENABLE_BOT_DETECTION !== 'false',
        hostCustomization: process.env.ENABLE_HOST_CUSTOMIZATION !== 'false',
        middleware: process.env.ENABLE_MIDDLEWARE !== 'false'
      },
      security: {
        enableSecurityHeaders: process.env.ENABLE_SECURITY_HEADERS !== 'false',
        enableCors: process.env.ENABLE_CORS !== 'false',
        allowedOrigins: (process.env.ALLOWED_ORIGINS || '*').split(',')
      }
    };
  }

  getConfig(): AppConfig {
    return this.config;
  }

  updateConfig(updates: Partial<AppConfig>): void {
    this.config = { ...this.config, ...updates };
  }

  getServerConfig() {
    return this.config.server;
  }

  getCacheConfig() {
    return this.config.cache;
  }

  getSeoConfig() {
    return this.config.seo;
  }

  getFeatureConfig() {
    return this.config.features;
  }

  getSecurityConfig() {
    return this.config.security;
  }

  isFeatureEnabled(feature: keyof AppConfig['features']): boolean {
    return this.config.features[feature];
  }

  reload(): void {
    this.config = this.loadConfig();
  }
}