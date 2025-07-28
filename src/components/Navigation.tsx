'use client';

import { useEffect, useState } from 'react';

export function Navigation() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <nav className="flex items-center gap-6">
        <div className="w-12 h-4 bg-gray-200 rounded animate-pulse"></div>
        <div className="w-12 h-4 bg-gray-200 rounded animate-pulse"></div>
        <div className="w-12 h-4 bg-gray-200 rounded animate-pulse"></div>
      </nav>
    );
  }

  return (
    <nav className="flex items-center gap-6">
      <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">Home</a>
      <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">About</a>
      <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">Contact</a>
    </nav>
  );
}

export function FooterNavigation() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <ul className="space-y-2 text-gray-400">
        <li><div className="w-16 h-4 bg-gray-600 rounded animate-pulse"></div></li>
        <li><div className="w-16 h-4 bg-gray-600 rounded animate-pulse"></div></li>
        <li><div className="w-16 h-4 bg-gray-600 rounded animate-pulse"></div></li>
      </ul>
    );
  }

  return (
    <ul className="space-y-2 text-gray-400">
      <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
      <li><a href="#" className="hover:text-white transition-colors">About</a></li>
      <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
    </ul>
  );
} 