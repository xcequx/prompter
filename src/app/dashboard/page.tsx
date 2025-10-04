'use client';

import React, { useEffect, useState } from 'react';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import Footer from '../../components/layout/Footer';
import { useStore } from '../../store';
import { Prompt } from '../../types';

export default function DashboardPage() {
  const { prompts, projects } = useStore();
  const [stats, setStats] = useState({
    totalPrompts: 0,
    totalProjects: 0,
    mostPopularPrompts: [] as Prompt[],
    bestRatedPrompts: [] as Prompt[],
    recentActivity: [] as Prompt[]
  });

  useEffect(() => {
    // Calculate statistics
    const totalPrompts = prompts.length;
    const totalProjects = projects.length;

    // Most popular prompts (by usage frequency)
    const mostPopularPrompts = [...prompts]
      .sort((a, b) => (b.usageFrequency || 0) - (a.usageFrequency || 0))
      .slice(0, 3);

    // Best rated prompts
    const bestRatedPrompts = [...prompts]
      .filter(p => p.rating && p.rating > 0)
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 3);

    // Recent activity (by updatedAt)
    const recentActivity = [...prompts]
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 5);

    setStats({
      totalPrompts,
      totalProjects,
      mostPopularPrompts,
      bestRatedPrompts,
      recentActivity
    });
  }, [prompts, projects]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Dashboard</h2>

          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow border border-gray-200 dark:border-gray-700">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Prompts</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalPrompts}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow border border-gray-200 dark:border-gray-700">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Active Projects</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalProjects}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow border border-gray-200 dark:border-gray-700">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Most Used</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {stats.mostPopularPrompts[0]?.usageFrequency || 0}
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow border border-gray-200 dark:border-gray-700">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Avg Rating</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {stats.bestRatedPrompts.length > 0
                  ? (stats.bestRatedPrompts.reduce((sum, p) => sum + (p.rating || 0), 0) / stats.bestRatedPrompts.length).toFixed(1)
                  : '0.0'
                }
              </p>
            </div>
          </div>

          {/* Detailed Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Most Popular Prompts */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Most Popular Prompts</h3>
              {stats.mostPopularPrompts.length > 0 ? (
                <div className="space-y-3">
                  {stats.mostPopularPrompts.map((prompt, index) => (
                    <div key={prompt.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 dark:text-white truncate">{prompt.title}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Used {prompt.usageFrequency || 0} times</p>
                      </div>
                      <span className="text-lg font-bold text-blue-600 dark:text-blue-400">#{index + 1}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 dark:text-gray-400">No prompts yet</p>
              )}
            </div>

            {/* Best Rated Prompts */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Best Rated Prompts</h3>
              {stats.bestRatedPrompts.length > 0 ? (
                <div className="space-y-3">
                  {stats.bestRatedPrompts.map((prompt, index) => (
                    <div key={prompt.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 dark:text-white truncate">{prompt.title}</p>
                        <div className="flex items-center">
                          <span className="text-yellow-500">★</span>
                          <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">{prompt.rating}/5</span>
                        </div>
                      </div>
                      <span className="text-lg font-bold text-green-600 dark:text-green-400">#{index + 1}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 dark:text-gray-400">No rated prompts yet</p>
              )}
            </div>

            {/* Recent Activity */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow border border-gray-200 dark:border-gray-700 lg:col-span-2">
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Recent Activity</h3>
              {stats.recentActivity.length > 0 ? (
                <div className="space-y-3">
                  {stats.recentActivity.map((prompt) => (
                    <div key={prompt.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 dark:text-white">{prompt.title}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Updated {new Date(prompt.updatedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {new Date(prompt.updatedAt).toLocaleTimeString()}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 dark:text-gray-400">No recent activity</p>
              )}
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}