'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { HostPreferences } from '../types/custom-context';
import { RenderStrategy } from '../services/render-strategy';

interface HostContextType {
  preferences: HostPreferences | null;
  loading: boolean;
  error: string | null;
  renderStrategy: RenderStrategy | null;
  isBot: boolean;
}

const HostContext = createContext<HostContextType | undefined>(undefined);

interface HostProviderProps {
  children: React.ReactNode;
  initialPreferences?: HostPreferences;
  renderStrategy?: RenderStrategy;
  isBot?: boolean;
}

export function HostProvider({ 
  children, 
  initialPreferences, 
  renderStrategy,
  isBot = false 
}: HostProviderProps) {
  const [preferences, setPreferences] = useState<HostPreferences | null>(
    initialPreferences || null
  );
  const [loading, setLoading] = useState(!initialPreferences);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialPreferences) {
      setPreferences(initialPreferences);
      setLoading(false);
      return;
    }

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
  }, [initialPreferences]);

  const value: HostContextType = {
    preferences,
    loading,
    error,
    renderStrategy: renderStrategy || null,
    isBot
  };

  return (
    <HostContext.Provider value={value}>
      {children}
    </HostContext.Provider>
  );
}

export function useHost(): HostContextType {
  const context = useContext(HostContext);
  if (context === undefined) {
    throw new Error('useHost must be used within a HostProvider');
  }
  return context;
}