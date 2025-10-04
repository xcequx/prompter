// API service for prompts
const API_BASE_URL = '/api';

export interface CreatePromptData {
  title: string;
  content: string;
  projectId?: string;
  modelType?: string;
  tagIds?: string[];
}

export interface UpdatePromptData {
  title?: string;
  content?: string;
  projectId?: string | null;
  modelType?: string;
  tagIds?: string[];
}

export interface PromptResponse {
  id: string;
  title: string;
  content: string;
  projectId?: string;
  modelType?: string;
  createdAt: string;
  updatedAt: string;
  project?: {
    id: string;
    name: string;
    description?: string;
  };
  promptTags: Array<{
    tag: {
      id: string;
      name: string;
      color?: string;
    };
  }>;
  promptVersions: Array<{
    id: string;
    content: string;
    changeNote?: string;
    createdAt: string;
  }>;
}

export const promptService = {
  async fetchPrompts(): Promise<PromptResponse[]> {
    const response = await fetch(`${API_BASE_URL}/prompts`);
    if (!response.ok) {
      throw new Error('Failed to fetch prompts');
    }
    return response.json();
  },

  async fetchPrompt(id: string): Promise<PromptResponse> {
    const response = await fetch(`${API_BASE_URL}/prompts/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch prompt');
    }
    return response.json();
  },

  async createPrompt(data: CreatePromptData): Promise<PromptResponse> {
    const response = await fetch(`${API_BASE_URL}/prompts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error('Failed to create prompt');
    }
    return response.json();
  },

  async updatePrompt(id: string, data: UpdatePromptData): Promise<PromptResponse> {
    const response = await fetch(`${API_BASE_URL}/prompts/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error('Failed to update prompt');
    }
    return response.json();
  },

  async deletePrompt(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/prompts/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete prompt');
    }
  },
};