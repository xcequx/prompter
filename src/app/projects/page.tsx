'use client';

import React, { useState, useEffect } from 'react';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import { useStore } from '../../store';
import { useToastStore } from '../../store/slices/toastSlice';

export default function ProjectsPage() {
  const { 
    projects, 
    prompts,
    fetchProjects, 
    fetchPrompts,
    createProject, 
    updateProjectAsync, 
    deleteProjectAsync,
    selectedProject, 
    setSelectedProject,
    loading 
  } = useStore();
  
  const [isCreating, setIsCreating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });

  useEffect(() => {
    fetchProjects();
    fetchPrompts();
  }, [fetchProjects, fetchPrompts]);

  const handleCreate = () => {
    setIsCreating(true);
    setIsEditing(false);
    setFormData({ name: '', description: '' });
  };

  const handleEdit = (project: typeof projects[0]) => {
    setSelectedProject(project);
    setIsEditing(true);
    setIsCreating(false);
    setFormData({
      name: project.name,
      description: project.description || ''
    });
  };

  const { addToast } = useToastStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (isEditing && selectedProject) {
        await updateProjectAsync(selectedProject.id, {
          name: formData.name,
          description: formData.description || undefined
        });
        addToast({
          type: 'success',
          message: 'Project updated successfully!',
        });
        setIsEditing(false);
        setSelectedProject(null);
      } else {
        await createProject({
          name: formData.name,
          description: formData.description || undefined
        });
        addToast({
          type: 'success',
          message: 'Project created successfully!',
        });
        setIsCreating(false);
      }
      
      setFormData({ name: '', description: '' });
    } catch (error) {
      addToast({
        type: 'error',
        message: error instanceof Error ? error.message : 'Operation failed',
      });
    }
  };

  const handleCancel = () => {
    setIsCreating(false);
    setIsEditing(false);
    setSelectedProject(null);
    setFormData({ name: '', description: '' });
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this project? All prompts will be unassigned.')) {
      try {
        await deleteProjectAsync(id);
        addToast({
          type: 'success',
          message: 'Project deleted successfully!',
        });
      } catch {
        addToast({
          type: 'error',
          message: 'Failed to delete project',
        });
      }
    }
  };

  const getProjectPromptCount = (projectId: string) => {
    return prompts.filter(p => p.projectId === projectId).length;
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <div className="mb-6 flex justify-between items-center">
            <h1 className="text-2xl font-bold">Projects Database</h1>
            <button
              onClick={handleCreate}
              disabled={isCreating || isEditing}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
            >
              + New Project
            </button>
          </div>

          {/* Create/Edit Form */}
          {(isCreating || isEditing) && (
            <div className="bg-white border border-gray-300 rounded p-4 mb-6">
              <h3 className="text-lg font-semibold mb-4">
                {isEditing ? 'Edit Project' : 'Create New Project'}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full p-2 border border-gray-300 rounded h-20"
                  />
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

          {/* Projects Table */}
          <div className="bg-white border border-gray-300 rounded overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-gray-300">
                <tr>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Name</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Description</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Prompts</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Updated</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-2 font-medium">{project.name}</td>
                    <td className="px-4 py-2 text-sm text-gray-600">
                      {project.description || '-'}
                    </td>
                    <td className="px-4 py-2 text-sm">
                      {getProjectPromptCount(project.id)}
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-600">
                      {project.updatedAt ? new Date(project.updatedAt).toLocaleDateString() : '-'}
                    </td>
                    <td className="px-4 py-2">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(project)}
                          className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(project.id)}
                          className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {projects.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                      No projects found. Create your first project.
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