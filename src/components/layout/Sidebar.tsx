'use client';

import React, { FC } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
  items?: { name: string; path: string; icon?: string }[];
}

const Sidebar: FC<SidebarProps> = ({
  items = [
    { name: 'Dashboard', path: '/', icon: '📊' },
    { name: 'Prompts', path: '/prompts', icon: '💬' },
    { name: 'Projects', path: '/projects', icon: '📁' },
    { name: 'Settings', path: '/settings', icon: '⚙️' }
  ]
}) => {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
          Prompter
        </h1>
        <nav>
          <ul className="space-y-2">
            {items.map((item) => {
              const isActive = pathname === item.path;
              return (
                <li key={item.name}>
                  <Link
                    href={item.path}
                    className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-r-2 border-blue-500'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="font-medium">{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;