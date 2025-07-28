export interface FeatureFlags {
  enableAnalytics: boolean;
  enableBotDetection: boolean;
  enableHostCustomization: boolean;
  enableSecurityHeaders: boolean;
  enableStreaming: boolean;
  enablePreloading: boolean;
  enableAbtesting: boolean;
}

export interface PerformanceConfig {
  cacheTTL: number;
  maxCacheSize: number;
  enableCompression: boolean;
  enableMinification: boolean;
}

export interface SecurityConfig {
  allowedOrigins: string[];
  enableCSP: boolean;
  enableHSTS: boolean;
  maxRequestSize: string;
}

export interface AppConfig {
  environment: string;
  port: number;
  hostname: string;
  features: FeatureFlags;
  performance: PerformanceConfig;
  security: SecurityConfig;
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
      environment: process.env.NODE_ENV || 'development',
      port: parseInt(process.env.PORT || '3000', 10),
      hostname: process.env.HOSTNAME || 'localhost',
      features: {
        enableAnalytics: this.parseBoolean(process.env.ENABLE_ANALYTICS, true),
        enableBotDetection: this.parseBoolean(process.env.ENABLE_BOT_DETECTION, true),
        enableHostCustomization: this.parseBoolean(process.env.ENABLE_HOST_CUSTOMIZATION, true),
        enableSecurityHeaders: this.parseBoolean(process.env.ENABLE_SECURITY_HEADERS, true),
        enableStreaming: this.parseBoolean(process.env.ENABLE_STREAMING, false),
        enablePreloading: this.parseBoolean(process.env.ENABLE_PRELOADING, true),
        enableAbtesting: this.parseBoolean(process.env.ENABLE_ABTESTING, false)
      },
      performance: {
        cacheTTL: parseInt(process.env.CACHE_TTL || '300000', 10),
        maxCacheSize: parseInt(process.env.MAX_CACHE_SIZE || '100', 10),
        enableCompression: this.parseBoolean(process.env.ENABLE_COMPRESSION, true),
        enableMinification: this.parseBoolean(process.env.ENABLE_MINIFICATION, true)
      },
      security: {
        allowedOrigins: process.env.ALLOWED_ORIGINS?.split(',') || ['*'],
        enableCSP: this.parseBoolean(process.env.ENABLE_CSP, true),
        enableHSTS: this.parseBoolean(process.env.ENABLE_HSTS, true),
        maxRequestSize: process.env.MAX_REQUEST_SIZE || '10mb'
      }
    };
  }

  private parseBoolean(value: string | undefined, defaultValue: boolean): boolean {
    if (value === undefined) return defaultValue;
    return value.toLowerCase() === 'true';
  }

  getConfig(): AppConfig {
    return this.config;
  }

  getFeatureFlag(flag: keyof FeatureFlags): boolean {
    return this.config.features[flag];
  }

  isFeatureEnabled(flag: keyof FeatureFlags): boolean {
    return this.getFeatureFlag(flag);
  }

  updateConfig(updates: Partial<AppConfig>): void {
    this.config = { ...this.config, ...updates };
  }

  isDevelopment(): boolean {
    return this.config.environment === 'development';
  }

  isProduction(): boolean {
    return this.config.environment === 'production';
  }

  getCacheConfig() {
    return this.config.performance;
  }

  getSecurityConfig() {
    return this.config.security;
  }
} 