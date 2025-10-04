// Prompt types
export interface Prompt {
  id: string;
  title: string;
  content: string;
  tags?: string[];
  projectId?: string;
  modelType?: string;
  rating?: number;
  usageFrequency?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface PromptState {
  prompts: Prompt[];
  selectedPrompt: Prompt | null;
  loading: boolean;
  error: string | null;
  searchQuery: string;
  selectedProjectId: string;
  selectedTags: string[];
  selectedModel: string;
  selectedRating: number;
  sortBy: string;
}

// Project types
export interface Project {
  id: string;
  name: string;
  description?: string;
  prompts: Prompt[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectState {
  projects: Project[];
  selectedProject: Project | null;
  loading: boolean;
  error: string | null;
}

// UI types
export interface UIState {
  modals: {
    projectModal: boolean;
    promptModal: boolean;
  };
  theme: 'light' | 'dark';
}