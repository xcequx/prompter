import { StateCreator } from 'zustand';
import { Project, ProjectState } from '../../types';
import { projectService, CreateProjectData, UpdateProjectData } from '../../services/api/projectService';

export interface ProjectSlice extends ProjectState {
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  setSelectedProject: (project: Project | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  // Async actions
  fetchProjects: () => Promise<void>;
  createProject: (data: CreateProjectData) => Promise<void>;
  updateProjectAsync: (id: string, data: UpdateProjectData) => Promise<void>;
  deleteProjectAsync: (id: string) => Promise<void>;
}

export const createProjectSlice: StateCreator<ProjectSlice> = (set) => ({
  projects: [],
  selectedProject: null,
  loading: false,
  error: null,

  addProject: (project) => set((state) => ({ projects: [...state.projects, project] })),

  updateProject: (id, updates) => set((state) => ({
    projects: state.projects.map(p => p.id === id ? { ...p, ...updates } : p)
  })),

  deleteProject: (id) => set((state) => ({
    projects: state.projects.filter(p => p.id !== id),
    selectedProject: state.selectedProject?.id === id ? null : state.selectedProject
  })),

  setSelectedProject: (project) => set({ selectedProject: project }),

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error }),

  fetchProjects: async () => {
    try {
      set({ loading: true, error: null });
      const projectResponses = await projectService.fetchProjects();
      const projects = projectResponses.map(p => ({
        id: p.id,
        name: p.name,
        description: p.description,
        prompts: p.prompts.map(prompt => ({
          id: prompt.id,
          title: prompt.title,
          content: prompt.content,
          tags: [], // API doesn't include tags in project prompts
          projectId: p.id,
          modelType: undefined,
          rating: undefined,
          usageFrequency: undefined,
          createdAt: new Date(), // API doesn't provide these
          updatedAt: new Date(),
        })),
        createdAt: new Date(p.createdAt),
        updatedAt: new Date(p.updatedAt),
      }));
      set({ projects, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to fetch projects', loading: false });
    }
  },

  createProject: async (data) => {
    try {
      set({ loading: true, error: null });
      const newProjectResponse = await projectService.createProject(data);
      const newProject = {
        id: newProjectResponse.id,
        name: newProjectResponse.name,
        description: newProjectResponse.description,
        prompts: newProjectResponse.prompts.map(prompt => ({
          id: prompt.id,
          title: prompt.title,
          content: prompt.content,
          tags: [],
          projectId: newProjectResponse.id,
          modelType: undefined,
          rating: undefined,
          usageFrequency: undefined,
          createdAt: new Date(),
          updatedAt: new Date(),
        })),
        createdAt: new Date(newProjectResponse.createdAt),
        updatedAt: new Date(newProjectResponse.updatedAt),
      };
      set((state) => ({ projects: [...state.projects, newProject], loading: false }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to create project', loading: false });
    }
  },

  updateProjectAsync: async (id, data) => {
    try {
      set({ loading: true, error: null });
      const updatedProjectResponse = await projectService.updateProject(id, data);
      const updatedProject = {
        id: updatedProjectResponse.id,
        name: updatedProjectResponse.name,
        description: updatedProjectResponse.description,
        prompts: updatedProjectResponse.prompts.map(prompt => ({
          id: prompt.id,
          title: prompt.title,
          content: prompt.content,
          tags: [],
          projectId: updatedProjectResponse.id,
          modelType: undefined,
          rating: undefined,
          usageFrequency: undefined,
          createdAt: new Date(),
          updatedAt: new Date(),
        })),
        createdAt: new Date(updatedProjectResponse.createdAt),
        updatedAt: new Date(updatedProjectResponse.updatedAt),
      };
      set((state) => ({
        projects: state.projects.map(p => p.id === id ? updatedProject : p),
        loading: false
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to update project', loading: false });
    }
  },

  deleteProjectAsync: async (id) => {
    try {
      set({ loading: true, error: null });
      await projectService.deleteProject(id);
      set((state) => ({
        projects: state.projects.filter(p => p.id !== id),
        selectedProject: state.selectedProject?.id === id ? null : state.selectedProject,
        loading: false
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to delete project', loading: false });
    }
  },
});