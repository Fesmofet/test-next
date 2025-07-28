import { NextRequest, NextResponse } from 'next/server';
import { HostPreferencesService } from '../../../services/host-preferences';
import { PerformanceMonitor } from '../../../services/performance-monitor';

export async function GET(request: NextRequest) {
  try {
    const hostPreferencesService = new HostPreferencesService();
    const performanceMonitor = new PerformanceMonitor();
    
    const cacheStats = hostPreferencesService.getCacheStats();
    const performanceStats = performanceMonitor.getStats();
    
    const stats = {
      timestamp: new Date().toISOString(),
      cache: cacheStats,
      performance: performanceStats,
      system: {
        memory: process.memoryUsage(),
        uptime: process.uptime(),
        nodeVersion: process.version
      }
    };
    
    return NextResponse.json(stats, {
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache'
      }
    });
  } catch (error) {
    console.error('Error fetching performance stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch performance stats' },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    performanceMonitor.clearMetrics();
    return NextResponse.json({ message: 'Performance metrics cleared' });
  } catch (error) {
    console.error('Error clearing performance metrics:', error);
    return NextResponse.json(
      { error: 'Failed to clear performance metrics' },
      { status: 500 }
    );
  }
} 