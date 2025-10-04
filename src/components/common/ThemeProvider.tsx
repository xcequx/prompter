'use client';

import { useEffect } from 'react';
import { useStore } from '../../store';

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { setTheme } = useStore();

  useEffect(() => {
    // Apply the theme class on mount
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' || 'light';
    setTheme(savedTheme);
  }, [setTheme]);

  return <>{children}</>;
}