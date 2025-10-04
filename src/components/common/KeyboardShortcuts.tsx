'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useStore } from '../../store';

export default function KeyboardShortcuts() {
  const router = useRouter();
  const pathname = usePathname();
  const { openModal } = useStore();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Cmd+K or Ctrl+K to focus search
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault();
        // Find search input - look for input with placeholder containing "search" or specific class
        const searchInput = document.querySelector('input[placeholder*="earch" i], input[type="text"]') as HTMLInputElement;
        if (searchInput) {
          searchInput.focus();
          searchInput.select(); // Select all text for easy replacement
        }
      }

      // Cmd+N or Ctrl+N to create new prompt
      if ((event.metaKey || event.ctrlKey) && event.key === 'n') {
        event.preventDefault();
        // Navigate to prompts page
        if (pathname !== '/prompts') {
          router.push('/prompts');
        } else {
          // If already on prompts page, could open create modal
          openModal('promptModal');
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [router, pathname, openModal]);

  return null; // This component doesn't render anything
}