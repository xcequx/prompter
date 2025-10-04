// Note types (formerly Prompt)
export interface Note {
  id: string;
  title: string;
  content: string; // Will be JSON string, but typed as string for compatibility
  tags?: string[];
  projectId?: string | null;
  type: 'NOTE' | 'TEMPLATE';
  isFavorite: boolean;
  isArchived: boolean;
  sourceTemplateId?: string | null;
  createdAt: Date;
  updatedAt: Date;
  // Legacy fields for backward compatibility
  modelType?: string;
  rating?: number;
  usageFrequency?: number;
}

// Alias for backward compatibility
export type Prompt = Note;

export interface NoteState {
  prompts: Note[]; // Keep as 'prompts' for backward compatibility with existing code
  selectedPrompt: Note | null;
  loading: boolean;
  error: string | null;
  searchQuery: string;
  selectedProjectId: string;
  selectedTags: string[];
  selectedModel: string;
  selectedRating: number;
  sortBy: string;
}

// Alias for backward compatibility
export type PromptState = NoteState;

// Project types
export interface Project {
  id: string;
  name: string;
  description?: string;
  notes?: Note[]; // Changed from prompts
  prompts?: Note[]; // Keep for backward compatibility
  color?: string;
  icon?: string;
  userId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProjectState {
  projects: Project[];
  selectedProject: Project | null;
  loading: boolean;
  error: string | null;
}

// Prompt Template types (new in v2.0)
export interface PromptTemplate {
  id: string;
  name: string;
  description?: string;
  content: string;
  version: number;
  createdAt: Date;
  updatedAt: Date;
}

// Tag types
export interface Tag {
  id: string;
  name: string;
  color?: string;
}

// UI types
export interface UIState {
  modals: {
    projectModal: boolean;
    promptModal: boolean;
  };
  theme: 'light' | 'dark';
}