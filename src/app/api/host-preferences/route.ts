import { NextRequest, NextResponse } from 'next/server';
import { HostPreferencesService } from '../../../services/host-preferences';

export async function GET(request: NextRequest) {
  try {
    const host = request.headers.get('host') || 'default';
    const hostPreferencesService = new HostPreferencesService();
    
    const preferences = await hostPreferencesService.getPreferences(host);
    
    return NextResponse.json(preferences, {
      headers: {
        'Cache-Control': 'public, max-age=300, s-maxage=600',
        'Vary': 'Host'
      }
    });
  } catch (error) {
    console.error('Error fetching host preferences:', error);
    return NextResponse.json(
      { error: 'Failed to fetch host preferences' },
      { status: 500 }
    );
  }
}