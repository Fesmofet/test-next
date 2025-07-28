'use client';

import React from 'react';
import { useHost } from './HostProvider';

interface DynamicLayoutProps {
  children: React.ReactNode;
}

export function DynamicLayout({ children }: DynamicLayoutProps) {
  const { preferences, loading } = useHost();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (!preferences) {
    return <div>{children}</div>;
  }

  const layoutClass = preferences.layout === 'grid' ? 'grid-layout' : 'standard-layout';
  const themeClass = `theme-${preferences.theme}`;

  return (
    <div 
      className={`${layoutClass} ${themeClass}`}
      style={{
        '--primary-color': preferences.branding.primaryColor,
        '--secondary-color': preferences.branding.secondaryColor,
      } as React.CSSProperties}
    >
      <style jsx>{`
        .theme-corporate {
          --bg-primary: #f8fafc;
          --text-primary: #1e293b;
          --text-secondary: #64748b;
        }
        
        .theme-modern {
          --bg-primary: #111827;
          --text-primary: #f9fafb;
          --text-secondary: #9ca3af;
        }
        
        .theme-default {
          --bg-primary: #ffffff;
          --text-primary: #374151;
          --text-secondary: #6b7280;
        }
        
        .grid-layout {
          display: grid;
          grid-template-columns: 1fr minmax(0, 1200px) 1fr;
          gap: 2rem;
          padding: 1rem;
        }
        
        .standard-layout {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }
      `}</style>
      {children}
    </div>
  );
}