import { NextRequest, NextResponse } from 'next/server';
import { PerformanceMonitor } from '../../../services/performance-monitor';

const performanceMonitor = PerformanceMonitor.getInstance();

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const timeWindow = parseInt(searchParams.get('timeWindow') || '3600000', 10);
    
    const stats = performanceMonitor.getStats(timeWindow);
    const uptime = performanceMonitor.getUptime();
    
    return NextResponse.json({
      stats,
      uptime,
      timestamp: new Date().toISOString()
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