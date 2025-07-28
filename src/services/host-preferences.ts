import { HostPreferences } from '../types/custom-context';

export class HostPreferencesService {
  private cache = new Map<string, HostPreferences>();
  private cacheExpiry = new Map<string, number>();
  private cacheTTL = 5 * 60 * 1000; // 5 minutes
  private maxCacheSize = 100;

  private defaultPreferences: HostPreferences = {
    theme: 'default',
    layout: 'standard',
    features: ['search', 'comments', 'social-share'],
    branding: {
      logo: '/logo.svg',
      primaryColor: '#3b82f6',
      secondaryColor: '#64748b'
    },
    seo: {
      title: 'Waivio Next',
      description: 'Next.js application with multi-tenant support',
      keywords: ['waivio', 'nextjs', 'multi-tenant']
    },
    performance: {
      enableStreaming: true,
      enablePreloading: true,
      cacheStrategy: 'conservative'
    }
  };

  private hostConfigurations: Record<string, Partial<HostPreferences>> = {
    'localhost:3000': {
      theme: 'startup',
      layout: 'hero',
      features: ['search', 'comments', 'social-share', 'analytics'],
      branding: {
        logo: '/waivio-logo.svg',
        primaryColor: '#8b5cf6',
        secondaryColor: '#7c3aed'
      },
      seo: {
        title: 'Waivio - Next Generation Platform',
        description: 'Building the future of web applications',
        keywords: ['waivio', 'nextjs', 'startup', 'innovation']
      },
      performance: {
        enableStreaming: true,
        enablePreloading: true,
        cacheStrategy: 'conservative'
      }
    },
    'site-a.com': {
      theme: 'corporate',
      branding: {
        logo: '/site-a-logo.svg',
        primaryColor: '#059669',
        secondaryColor: '#047857'
      },
      seo: {
        title: 'Site A - Corporate Platform',
        description: 'Professional business platform',
        keywords: ['business', 'corporate', 'platform']
      },
      performance: {
        enableStreaming: false,
        enablePreloading: true,
        cacheStrategy: 'aggressive'
      }
    },
    'site-b.com': {
      theme: 'modern',
      layout: 'grid',
      features: ['search', 'analytics', 'api'],
      branding: {
        logo: '/site-b-logo.svg',
        primaryColor: '#dc2626',
        secondaryColor: '#991b1b'
      },
      seo: {
        title: 'Site B - Modern Interface',
        description: 'Cutting-edge user experience',
        keywords: ['modern', 'interface', 'ux']
      },
      performance: {
        enableStreaming: true,
        enablePreloading: true,
        cacheStrategy: 'conservative'
      }
    }
  };

  async getPreferences(host: string): Promise<HostPreferences> {
    const cacheKey = this.normalizeDomain(host);
    
    if (this.isCacheValid(cacheKey)) {
      return this.cache.get(cacheKey)!;
    }

    const preferences = await this.fetchPreferences(host);
    this.setCache(cacheKey, preferences);
    
    return preferences;
  }

  private async fetchPreferences(host: string): Promise<HostPreferences> {
    const normalizedHost = this.normalizeDomain(host);
    const hostConfig = this.hostConfigurations[normalizedHost] || {};
    
    const preferences: HostPreferences = {
      ...this.defaultPreferences,
      ...hostConfig,
      branding: {
        ...this.defaultPreferences.branding,
        ...hostConfig.branding
      },
      seo: {
        ...this.defaultPreferences.seo,
        ...hostConfig.seo
      },
      performance: {
        ...this.defaultPreferences.performance,
        ...hostConfig.performance
      }
    };

    return preferences;
  }

  private normalizeDomain(host: string): string {
    return host.replace(/^www\./, '').toLowerCase();
  }

  private isCacheValid(cacheKey: string): boolean {
    if (!this.cache.has(cacheKey)) return false;
    
    const expiry = this.cacheExpiry.get(cacheKey);
    if (!expiry || Date.now() > expiry) {
      this.cache.delete(cacheKey);
      this.cacheExpiry.delete(cacheKey);
      return false;
    }
    
    return true;
  }

  private setCache(cacheKey: string, preferences: HostPreferences): void {
    // Implement LRU cache eviction
    if (this.cache.size >= this.maxCacheSize) {
      const oldestKey = this.cache.keys().next().value;
      if (oldestKey) {
        this.cache.delete(oldestKey);
        this.cacheExpiry.delete(oldestKey);
      }
    }
    
    this.cache.set(cacheKey, preferences);
    this.cacheExpiry.set(cacheKey, Date.now() + this.cacheTTL);
  }

  clearCache(host?: string): void {
    if (host) {
      const cacheKey = this.normalizeDomain(host);
      this.cache.delete(cacheKey);
      this.cacheExpiry.delete(cacheKey);
    } else {
      this.cache.clear();
      this.cacheExpiry.clear();
    }
  }

  addHostConfiguration(host: string, config: Partial<HostPreferences>): void {
    const normalizedHost = this.normalizeDomain(host);
    this.hostConfigurations[normalizedHost] = config;
    this.clearCache(host);
  }

  getHostConfiguration(host: string): Partial<HostPreferences> | undefined {
    const normalizedHost = this.normalizeDomain(host);
    return this.hostConfigurations[normalizedHost];
  }

  // Performance monitoring methods
  getCacheStats() {
    return {
      size: this.cache.size,
      maxSize: this.maxCacheSize,
      hitRate: this.calculateHitRate(),
      memoryUsage: this.estimateMemoryUsage()
    };
  }

  private calculateHitRate(): number {
    // This would need to be implemented with actual hit tracking
    return 0.85; // Placeholder
  }

  private estimateMemoryUsage(): number {
    return this.cache.size * 1024; // Rough estimate: 1KB per entry
  }
}