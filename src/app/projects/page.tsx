'use client';

import React, { useState, useEffect } from 'react';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import Footer from '../../components/layout/Footer';
import ProjectTree from '../../components/projects/ProjectTree';
import ProjectModal from '../../components/projects/ProjectModal';
import { useStore } from '../../store';
import { DropResult } from '@hello-pangea/dnd';
import { Prompt } from '../../types';

export default function ProjectsPage() {
  const { projects, prompts, fetchProjects, fetchPrompts, createProject, updateProjectAsync, selectedProject, setSelectedProject, updatePromptAsync } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchProjects();
    fetchPrompts();
  }, [fetchProjects, fetchPrompts]);

  const handleSelect = (id: string) => {
    setSelectedProject(projects.find(p => p.id === id) || null);
    setIsModalOpen(true);
  };

  const handlePromptClick = (id: string) => {
    // This would typically navigate to the prompt editor
    console.log('Prompt clicked:', id);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const handleSave = async (projectData: { name: string; description?: string }) => {
    if (selectedProject) {
      // Update existing project
      await updateProjectAsync(selectedProject.id, projectData);
    } else {
      // Create new project
      await createProject(projectData);
    }
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const handleDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId } = result;

    // If dropped outside of a droppable area or in the same position
    if (!destination || (destination.droppableId === source.droppableId && destination.index === source.index)) {
      return;
    }

    // Find the prompt being moved
    const prompt = prompts.find(p => p.id === draggableId);
    if (!prompt) return;

    // Update the prompt's projectId based on where it was dropped
    const newProjectId = destination.droppableId === 'unassigned' ? null : destination.droppableId;

    // Update the prompt in the store
    await updatePromptAsync(prompt.id, { projectId: newProjectId });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4">
          <h2 className="text-2xl font-bold mb-4">Projects</h2>
          <button
            className="mb-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={() => setIsModalOpen(true)}
          >
            New Project
          </button>
          <ProjectTree
            projects={projects}
            prompts={prompts}
            onSelect={handleSelect}
            onPromptClick={handlePromptClick}
            onDragEnd={handleDragEnd}
          />
          <ProjectModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            project={selectedProject || undefined}
            onSave={handleSave}
          />
        </main>
      </div>
      <Footer />
    </div>
  );
}