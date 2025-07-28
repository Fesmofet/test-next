import { BotDetectionService } from './bot-detection';
import { HostPreferences } from '../types/custom-context';

export type RenderMode = 'ssr' | 'csr' | 'hybrid';

export interface RenderStrategy {
  mode: RenderMode;
  shouldHydrate: boolean;
  seoOptimized: boolean;
  performanceOptimized: boolean;
}

export class RenderStrategyService {
  private botDetectionService: BotDetectionService;

  constructor() {
    this.botDetectionService = new BotDetectionService();
  }

  determineRenderStrategy(
    userAgent: string,
    hostPreferences: HostPreferences,
    path: string
  ): RenderStrategy {
    const isBot = this.botDetectionService.isBot(userAgent);
    const isSocialMediaBot = this.botDetectionService.isSocialMediaBot(userAgent);
    
    // Force SSR for bots and social media crawlers
    if (isBot || isSocialMediaBot) {
      return {
        mode: 'ssr',
        shouldHydrate: false,
        seoOptimized: true,
        performanceOptimized: false
      };
    }

    // Check for performance-critical paths
    const performancePaths = ['/dashboard', '/admin', '/analytics'];
    const isPerformancePath = performancePaths.some(p => path.startsWith(p));

    // Check for SEO-critical paths
    const seoPaths = ['/', '/blog', '/products', '/about'];
    const isSeoPath = seoPaths.some(p => path.startsWith(p));

    // Hybrid rendering for SEO-critical pages
    if (isSeoPath && hostPreferences.features.includes('seo-optimization')) {
      return {
        mode: 'hybrid',
        shouldHydrate: true,
        seoOptimized: true,
        performanceOptimized: true
      };
    }

    // CSR for performance-critical paths
    if (isPerformancePath) {
      return {
        mode: 'csr',
        shouldHydrate: true,
        seoOptimized: false,
        performanceOptimized: true
      };
    }

    // Default to CSR for regular users
    return {
      mode: 'csr',
      shouldHydrate: true,
      seoOptimized: false,
      performanceOptimized: true
    };
  }

  shouldPreloadData(strategy: RenderStrategy): boolean {
    return strategy.mode === 'ssr' || strategy.mode === 'hybrid';
  }

  shouldStreamResponse(strategy: RenderStrategy): boolean {
    return strategy.mode === 'ssr' && strategy.performanceOptimized;
  }

  getCacheHeaders(strategy: RenderStrategy): Record<string, string> {
    if (strategy.mode === 'ssr') {
      return {
        'Cache-Control': 'public, max-age=300, s-maxage=600',
        'Vary': 'User-Agent, Accept-Language'
      };
    }
    
    return {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    };
  }
} 