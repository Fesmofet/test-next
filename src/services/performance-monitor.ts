import { CustomContext } from '../types/custom-context';

export interface PerformanceMetrics {
  requestId: string;
  timestamp: number;
  host: string;
  path: string;
  userAgent: string;
  isBot: boolean;
  renderMode: string;
  responseTime: number;
  memoryUsage: number;
  cpuUsage?: number;
  cacheHit: boolean;
  errors: string[];
}

export interface PerformanceStats {
  totalRequests: number;
  averageResponseTime: number;
  botRequests: number;
  userRequests: number;
  cacheHitRate: number;
  errorRate: number;
  topPaths: Array<{ path: string; count: number }>;
  topHosts: Array<{ host: string; count: number }>;
}

export class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private metrics: PerformanceMetrics[] = [];
  private maxMetrics = 1000;
  private startTime = Date.now();

  private constructor() {}

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  startRequest(context: CustomContext): string {
    return context.requestId;
  }

  endRequest(
    requestId: string,
    responseTime: number,
    cacheHit: boolean = false,
    errors: string[] = []
  ): void {
    const metric: PerformanceMetrics = {
      requestId,
      timestamp: Date.now(),
      host: '', // Will be filled from context
      path: '',
      userAgent: '',
      isBot: false,
      renderMode: '',
      responseTime,
      memoryUsage: process.memoryUsage().heapUsed,
      cacheHit,
      errors
    };

    this.metrics.push(metric);

    // Keep only recent metrics
    if (this.metrics.length > this.maxMetrics) {
      this.metrics = this.metrics.slice(-this.maxMetrics);
    }

    // Log in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`Performance: ${responseTime}ms - ${metric.path} (${metric.renderMode})`);
    }
  }

  getStats(timeWindow: number = 3600000): PerformanceStats { // Default 1 hour
    const cutoff = Date.now() - timeWindow;
    const recentMetrics = this.metrics.filter(m => m.timestamp > cutoff);

    if (recentMetrics.length === 0) {
      return {
        totalRequests: 0,
        averageResponseTime: 0,
        botRequests: 0,
        userRequests: 0,
        cacheHitRate: 0,
        errorRate: 0,
        topPaths: [],
        topHosts: []
      };
    }

    const totalRequests = recentMetrics.length;
    const averageResponseTime = recentMetrics.reduce((sum, m) => sum + m.responseTime, 0) / totalRequests;
    const botRequests = recentMetrics.filter(m => m.isBot).length;
    const userRequests = totalRequests - botRequests;
    const cacheHits = recentMetrics.filter(m => m.cacheHit).length;
    const cacheHitRate = cacheHits / totalRequests;
    const errors = recentMetrics.filter(m => m.errors.length > 0).length;
    const errorRate = errors / totalRequests;

    // Top paths
    const pathCounts = new Map<string, number>();
    recentMetrics.forEach(m => {
      pathCounts.set(m.path, (pathCounts.get(m.path) || 0) + 1);
    });
    const topPaths = Array.from(pathCounts.entries())
      .map(([path, count]) => ({ path, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    // Top hosts
    const hostCounts = new Map<string, number>();
    recentMetrics.forEach(m => {
      hostCounts.set(m.host, (hostCounts.get(m.host) || 0) + 1);
    });
    const topHosts = Array.from(hostCounts.entries())
      .map(([host, count]) => ({ host, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    return {
      totalRequests,
      averageResponseTime,
      botRequests,
      userRequests,
      cacheHitRate,
      errorRate,
      topPaths,
      topHosts
    };
  }

  getUptime(): number {
    return Date.now() - this.startTime;
  }

  clearMetrics(): void {
    this.metrics = [];
  }

  exportMetrics(): PerformanceMetrics[] {
    return [...this.metrics];
  }
} 