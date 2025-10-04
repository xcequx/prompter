'use client';

import React, { FC, useMemo, useState } from 'react';
import { useStore } from '../../store';
import { Prompt } from '../../types';
import PromptCard from './PromptCard';
import ImportModal from './ImportModal';
import SearchBar from '../common/SearchBar';
import TagSelector from '../common/TagSelector';
import ModelSelector from '../common/ModelSelector';
import { Upload } from 'lucide-react';

interface PromptListProps {
  onPromptClick?: (id: string) => void;
}

const PromptList: FC<PromptListProps> = ({ onPromptClick }) => {
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  const {
    prompts,
    searchQuery,
    selectedProjectId,
    selectedTags,
    selectedModel,
    selectedRating,
    sortBy,
    setSearchQuery,
    setSelectedProjectFilter,
    setSelectedTags,
    setSelectedModel,
    setSelectedRating,
    setSortBy,
    projects,
    addPrompt,
  } = useStore();

  const handleImport = (importedPrompts: Prompt[]) => {
    importedPrompts.forEach(prompt => {
      // Generate new ID if not present or if it conflicts
      const newPrompt = {
        ...prompt,
        id: prompt.id && !prompts.some(p => p.id === prompt.id) ? prompt.id : crypto.randomUUID(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      addPrompt(newPrompt);
    });
  };

  // Get unique tags from all prompts
  const availableTags = useMemo(() => {
    const tagSet = new Set<string>();
    prompts.forEach(prompt => {
      prompt.tags?.forEach(tag => tagSet.add(tag));
    });
    return Array.from(tagSet);
  }, [prompts]);

  // Get unique models from all prompts
  const availableModels = useMemo(() => {
    const modelSet = new Set<string>();
    prompts.forEach(prompt => {
      if (prompt.modelType) modelSet.add(prompt.modelType);
    });
    return Array.from(modelSet);
  }, [prompts]);

  // Filter and sort prompts
  const filteredAndSortedPrompts = useMemo(() => {
    const filtered = prompts.filter(prompt => {
      // Search filter
      if (searchQuery && !prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !prompt.content.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      // Project filter
      if (selectedProjectId && prompt.projectId !== selectedProjectId) {
        return false;
      }

      // Tags filter
      if (selectedTags.length > 0 && !selectedTags.every(tag => prompt.tags?.includes(tag))) {
        return false;
      }

      // Model filter
      if (selectedModel && prompt.modelType !== selectedModel) {
        return false;
      }

      // Rating filter
      if (selectedRating > 0 && (!prompt.rating || prompt.rating < selectedRating)) {
        return false;
      }

      return true;
    });

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.title.localeCompare(b.title);
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'usage':
          return (b.usageFrequency || 0) - (a.usageFrequency || 0);
        case 'date':
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

    return filtered;
  }, [prompts, searchQuery, selectedProjectId, selectedTags, selectedModel, selectedRating, sortBy]);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 dark:border-slate-700">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Prompts</h3>
          <button
            onClick={() => setIsImportModalOpen(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Upload className="w-4 h-4 mr-2" />
            Import
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="px-6 py-4 border-b border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-700">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-2">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search prompts..."
            />
          </div>

          <select
            className="px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-600 dark:text-white"
            value={selectedProjectId}
            onChange={(e) => setSelectedProjectFilter(e.target.value)}
          >
            <option value="">All Projects</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>

          <TagSelector
            selectedTags={selectedTags}
            availableTags={availableTags}
            onChange={setSelectedTags}
          />

          <ModelSelector
            selectedModel={selectedModel}
            models={availableModels}
            onChange={setSelectedModel}
          />
        </div>

        <div className="flex items-center gap-4 mt-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Min Rating:</label>
            <select
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-600 dark:text-white"
              value={selectedRating}
              onChange={(e) => setSelectedRating(Number(e.target.value))}
            >
              <option value={0}>Any</option>
              <option value={1}>★</option>
              <option value={2}>★★</option>
              <option value={3}>★★★</option>
              <option value={4}>★★★★</option>
              <option value={5}>★★★★★</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Sort by:</label>
            <select
              className="px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-600 dark:text-white"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="date">Date</option>
              <option value="name">Name</option>
              <option value="rating">Rating</option>
              <option value="usage">Usage</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {filteredAndSortedPrompts.length > 0 ? (
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-slate-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Model
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Rating
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Usage
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Updated
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-200 dark:divide-slate-700">
              {filteredAndSortedPrompts.map((prompt) => (
                <tr
                  key={prompt.id}
                  className="hover:bg-gray-50 dark:hover:bg-slate-700 cursor-pointer transition-colors"
                  onClick={() => onPromptClick?.(prompt.id)}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600 dark:text-blue-400">💬</span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-xs">
                          {prompt.title}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">
                          {prompt.content.substring(0, 50)}...
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-gray-300 rounded-full">
                      {prompt.modelType || 'Default'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {prompt.rating ? (
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={`text-sm ${i < prompt.rating! ? 'text-yellow-400' : 'text-gray-300'}`}
                          >
                            ★
                          </span>
                        ))}
                        <span className="ml-1 text-sm text-gray-600 dark:text-gray-400">{prompt.rating}/5</span>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">Not rated</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    <div className="flex items-center">
                      <span className="text-green-600 dark:text-green-400 font-medium">
                        {prompt.usageFrequency || 0}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center">
                      <span>{new Date(prompt.updatedAt || Date.now()).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onPromptClick?.(prompt.id);
                      }}
                      className="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 font-medium"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-12">
            <div className="mx-auto w-24 h-24 bg-gray-100 dark:bg-slate-700 rounded-full flex items-center justify-center mb-4">
              <span className="text-3xl">📝</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No prompts found</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">Try adjusting your filters or create a new prompt.</p>
            <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              Create Prompt
            </button>
          </div>
        )}
      </div>

      {/* Import Modal */}
      <ImportModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onImport={handleImport}
      />
    </div>
  );
};

export default PromptList;