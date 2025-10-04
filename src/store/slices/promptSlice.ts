import { StateCreator } from 'zustand';
import { Prompt, PromptState } from '../../types';
import { CreatePromptData, UpdatePromptData } from '../../services/api/promptService';

export interface PromptSlice extends PromptState {
  addPrompt: (prompt: Prompt) => void;
  updatePrompt: (id: string, updates: Partial<Prompt>) => void;
  deletePrompt: (id: string) => void;
  setSelectedPrompt: (prompt: Prompt | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearchQuery: (query: string) => void;
  setSelectedProjectFilter: (projectId: string) => void;
  setSelectedTags: (tags: string[]) => void;
  setSelectedModel: (model: string) => void;
  setSelectedRating: (rating: number) => void;
  setSortBy: (sort: string) => void;
  // Async actions
  fetchPrompts: () => Promise<void>;
  createPrompt: (data: CreatePromptData) => Promise<void>;
  updatePromptAsync: (id: string, data: UpdatePromptData) => Promise<void>;
  deletePromptAsync: (id: string) => Promise<void>;
}

import { promptService } from '../../services/api/promptService';

export const createPromptSlice: StateCreator<PromptSlice> = (set) => ({
  prompts: [],
  selectedPrompt: null,
  loading: false,
  error: null,
  searchQuery: '',
  selectedProjectId: '',
  selectedTags: [],
  selectedModel: '',
  selectedRating: 0,
  sortBy: 'date',

  addPrompt: (prompt) => set((state) => ({ prompts: [...state.prompts, prompt] })),

  updatePrompt: (id, updates) => set((state) => ({
    prompts: state.prompts.map(p => p.id === id ? { ...p, ...updates } : p)
  })),

  deletePrompt: (id) => set((state) => ({
    prompts: state.prompts.filter(p => p.id !== id),
    selectedPrompt: state.selectedPrompt?.id === id ? null : state.selectedPrompt
  })),

  setSelectedPrompt: (prompt) => set({ selectedPrompt: prompt }),

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  setSelectedProjectFilter: (projectId) => set({ selectedProjectId: projectId }),

  setSelectedTags: (tags) => set({ selectedTags: tags }),

  setSelectedModel: (model) => set({ selectedModel: model }),

  setSelectedRating: (rating) => set({ selectedRating: rating }),

  setSortBy: (sort) => set({ sortBy: sort }),

  fetchPrompts: async () => {
    try {
      set({ loading: true, error: null });
      const promptResponses = await promptService.fetchPrompts();
      const prompts = promptResponses.map(p => ({
        id: p.id,
        title: p.title,
        content: p.content,
        tags: p.promptTags.map(pt => pt.tag.name),
        projectId: p.projectId,
        modelType: p.modelType,
        rating: undefined, // Not in API yet
        usageFrequency: undefined, // Not in API yet
        createdAt: new Date(p.createdAt),
        updatedAt: new Date(p.updatedAt),
      }));
      set({ prompts, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to fetch prompts', loading: false });
    }
  },

  createPrompt: async (data) => {
    try {
      set({ loading: true, error: null });
      const newPromptResponse = await promptService.createPrompt(data);
      const newPrompt = {
        id: newPromptResponse.id,
        title: newPromptResponse.title,
        content: newPromptResponse.content,
        tags: newPromptResponse.promptTags.map(pt => pt.tag.name),
        projectId: newPromptResponse.projectId,
        modelType: newPromptResponse.modelType,
        rating: undefined,
        usageFrequency: undefined,
        createdAt: new Date(newPromptResponse.createdAt),
        updatedAt: new Date(newPromptResponse.updatedAt),
      };
      set((state) => ({ prompts: [...state.prompts, newPrompt], loading: false }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to create prompt', loading: false });
    }
  },

  updatePromptAsync: async (id, data) => {
    try {
      set({ loading: true, error: null });
      const updatedPromptResponse = await promptService.updatePrompt(id, data);
      const updatedPrompt = {
        id: updatedPromptResponse.id,
        title: updatedPromptResponse.title,
        content: updatedPromptResponse.content,
        tags: updatedPromptResponse.promptTags.map(pt => pt.tag.name),
        projectId: updatedPromptResponse.projectId,
        modelType: updatedPromptResponse.modelType,
        rating: undefined,
        usageFrequency: undefined,
        createdAt: new Date(updatedPromptResponse.createdAt),
        updatedAt: new Date(updatedPromptResponse.updatedAt),
      };
      set((state) => ({
        prompts: state.prompts.map(p => p.id === id ? updatedPrompt : p),
        loading: false
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to update prompt', loading: false });
    }
  },

  deletePromptAsync: async (id) => {
    try {
      set({ loading: true, error: null });
      await promptService.deletePrompt(id);
      set((state) => ({
        prompts: state.prompts.filter(p => p.id !== id),
        selectedPrompt: state.selectedPrompt?.id === id ? null : state.selectedPrompt,
        loading: false
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to delete prompt', loading: false });
    }
  },
});