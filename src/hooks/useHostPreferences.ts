'use client';

import { useEffect, useState } from 'react';
import { HostPreferences } from '../types/custom-context';

export function useHostPreferences() {
  const [preferences, setPreferences] = useState<HostPreferences | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPreferences() {
      try {
        setLoading(true);
        const response = await fetch('/api/host-preferences');
        
        if (!response.ok) {
          throw new Error('Failed to fetch host preferences');
        }
        
        const data = await response.json();
        setPreferences(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }

    fetchPreferences();
  }, []);

  return { preferences, loading, error };
}