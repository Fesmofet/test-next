import { NextRequest, NextResponse } from 'next/server';
import { HostPreferencesService } from '../../../services/host-preferences';

const hostPreferencesService = new HostPreferencesService();

export async function GET(request: NextRequest) {
  try {
    const host = request.headers.get('host') || 'default';
    const preferences = await hostPreferencesService.getPreferences(host);
    
    return NextResponse.json(preferences);
  } catch (error) {
    console.error('Error fetching host preferences:', error);
    return NextResponse.json(
      { error: 'Failed to fetch host preferences' },
      { status: 500 }
    );
  }
}