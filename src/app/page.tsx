'use client';

import React, { useEffect, useState } from 'react';
import Header from '../components/layout/Header';
import Sidebar from '../components/layout/Sidebar';
import Footer from '../components/layout/Footer';
import { useStore } from '../store';
import { Prompt } from '../types';

export default function Home() {
  const { prompts, projects, fetchPrompts, fetchProjects } = useStore();
  const [stats, setStats] = useState({
    totalPrompts: 0,
    totalProjects: 0,
    mostPopularPrompts: [] as Prompt[],
    bestRatedPrompts: [] as Prompt[],
    recentActivity: [] as Prompt[]
  });

  useEffect(() => {
    // Fetch data on mount
    fetchPrompts();
    fetchProjects();
  }, [fetchPrompts, fetchProjects]);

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
      .sort((a, b) => new Date(b.updatedAt || Date.now()).getTime() - new Date(a.updatedAt || Date.now()).getTime())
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
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Dashboard</h1>
              <p className="text-gray-600 dark:text-gray-400">Welcome back! Here&apos;s an overview of your AI prompts.</p>
            </div>

            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Prompts</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{stats.totalPrompts}</p>
                  </div>
                  <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <span className="text-2xl">💬</span>
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Projects</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{stats.totalProjects}</p>
                  </div>
                  <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                    <span className="text-2xl">📁</span>
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Most Used</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
                      {stats.mostPopularPrompts[0]?.usageFrequency || 0}
                    </p>
                  </div>
                  <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <span className="text-2xl">🔥</span>
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Rating</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
                      {stats.bestRatedPrompts.length > 0
                        ? (stats.bestRatedPrompts.reduce((sum, p) => sum + (p.rating || 0), 0) / stats.bestRatedPrompts.length).toFixed(1)
                        : '0.0'
                      }
                    </p>
                  </div>
                  <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                    <span className="text-2xl">⭐</span>
                  </div>
                </div>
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
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
