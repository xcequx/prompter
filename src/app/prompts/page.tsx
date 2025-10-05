'use client';

import React, { useState, useEffect } from 'react';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import { useStore } from '../../store';
import { useToastStore } from '../../store/slices/toastSlice';

export default function PromptsPage() {
  const { 
    prompts, 
    projects,
    fetchPrompts, 
    fetchProjects,
    selectedPrompt, 
    setSelectedPrompt, 
    createPrompt, 
    updatePromptAsync,
    deletePromptAsync,
    loading 
  } = useStore();
  
  const [isCreating, setIsCreating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    projectId: ''
  });
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [enhancementType, setEnhancementType] = useState('improve');
  const [showEnhancer, setShowEnhancer] = useState(false);

  useEffect(() => {
    fetchPrompts();
    fetchProjects();
  }, [fetchPrompts, fetchProjects]);

  const handleCreate = () => {
    setIsCreating(true);
    setIsEditing(false);
    setFormData({ title: '', content: '', projectId: '' });
  };

  const handleEdit = (prompt: typeof prompts[0]) => {
    setSelectedPrompt(prompt);
    setIsEditing(true);
    setIsCreating(false);
    setFormData({
      title: prompt.title,
      content: prompt.content,
      projectId: prompt.projectId || ''
    });
  };

  const { addToast } = useToastStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (isEditing && selectedPrompt) {
        await updatePromptAsync(selectedPrompt.id, {
          title: formData.title,
          content: formData.content,
          projectId: formData.projectId || null
        });
        addToast({
          type: 'success',
          message: 'Prompt updated successfully!',
        });
        setIsEditing(false);
        setSelectedPrompt(null);
      } else {
        await createPrompt({
          title: formData.title,
          content: formData.content,
          projectId: formData.projectId || undefined
        });
        addToast({
          type: 'success',
          message: 'Prompt created successfully!',
        });
        setIsCreating(false);
      }
      
      setFormData({ title: '', content: '', projectId: '' });
    } catch {
      addToast({
        type: 'error',
        message: 'Operation failed',
      });
    }
  };

  const handleCancel = () => {
    setIsCreating(false);
    setIsEditing(false);
    setSelectedPrompt(null);
    setFormData({ title: '', content: '', projectId: '' });
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this prompt?')) {
      try {
        await deletePromptAsync(id);
        addToast({
          type: 'success',
          message: 'Prompt deleted successfully!',
        });
      } catch {
        addToast({
          type: 'error',
          message: 'Failed to delete prompt',
        });
      }
    }
  };

  const handleEnhance = async () => {
    if (!formData.content.trim()) {
      addToast({
        type: 'warning',
        message: 'Please enter some content first',
      });
      return;
    }
    
    setIsEnhancing(true);
    try {
      const response = await fetch('/api/enhance-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: formData.content,
          enhancementType
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to enhance prompt');
      }

      const data = await response.json();
      setFormData({ ...formData, content: data.enhancedPrompt });
      addToast({
        type: 'success',
        message: 'Prompt enhanced successfully!',
      });
    } catch {
      addToast({
        type: 'error',
        message: 'Failed to enhance prompt',
      });
    } finally {
      setIsEnhancing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <div className="mb-6 flex justify-between items-center">
            <h1 className="text-2xl font-bold">Prompts Database</h1>
            <button
              onClick={handleCreate}
              disabled={isCreating || isEditing}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
            >
              + New Prompt
            </button>
          </div>

          {/* Create/Edit Form */}
          {(isCreating || isEditing) && (
            <div className="bg-white border border-gray-300 rounded p-4 mb-6">
              <h3 className="text-lg font-semibold mb-4">
                {isEditing ? 'Edit Prompt' : 'Create New Prompt'}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Content *</label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded h-32 font-mono text-sm"
                    required
                  />
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowEnhancer(!showEnhancer)}
                      className="text-sm text-blue-600 hover:text-blue-700"
                    >
                      {showEnhancer ? '− Hide' : '+ Show'} AI Enhancement
                    </button>
                  </div>
                  {showEnhancer && (
                    <div className="mt-3 p-3 bg-purple-50 border border-purple-200 rounded">
                      <div className="flex items-center gap-2 mb-2">
                        <select
                          value={enhancementType}
                          onChange={(e) => setEnhancementType(e.target.value)}
                          className="flex-1 p-2 border border-gray-300 rounded text-sm"
                        >
                          <option value="improve">Improve Quality</option>
                          <option value="shorten">Make Shorter</option>
                          <option value="expand">Make More Detailed</option>
                          <option value="clarify">Clarify Intent</option>
                          <option value="optimize">Optimize for AI</option>
                        </select>
                        <button
                          type="button"
                          onClick={handleEnhance}
                          disabled={isEnhancing || !formData.content.trim()}
                          className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-50 text-sm"
                        >
                          {isEnhancing ? 'Enhancing...' : '✨ Enhance'}
                        </button>
                      </div>
                      <p className="text-xs text-purple-700">
                        AI will analyze and improve your prompt based on the selected enhancement type.
                      </p>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Project</label>
                  <select
                    value={formData.projectId}
                    onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded"
                  >
                    <option value="">No Project</option>
                    {projects.map(project => (
                      <option key={project.id} value={project.id}>
                        {project.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
                  >
                    {loading ? 'Saving...' : (isEditing ? 'Update' : 'Create')}
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Prompts Table */}
          <div className="bg-white border border-gray-300 rounded overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-gray-300">
                <tr>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Title</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Content Preview</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Project</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Updated</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {prompts.map((prompt) => (
                  <tr key={prompt.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-2 font-medium">{prompt.title}</td>
                    <td className="px-4 py-2 text-sm text-gray-600 max-w-md truncate">
                      {prompt.content.substring(0, 100)}...
                    </td>
                    <td className="px-4 py-2 text-sm">
                      {prompt.projectId 
                        ? projects.find(p => p.id === prompt.projectId)?.name || 'Unknown'
                        : '-'
                      }
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-600">
                      {new Date(prompt.updatedAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-2">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(prompt)}
                          className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(prompt.id)}
                          className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {prompts.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                      No prompts found. Create your first prompt.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}