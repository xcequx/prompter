// API service for tags
const API_BASE_URL = '/api';

export interface CreateTagData {
  name: string;
  color?: string;
}

export interface UpdateTagData {
  name?: string;
  color?: string;
}

export interface TagResponse {
  id: string;
  name: string;
  color?: string;
  createdAt: string;
  updatedAt: string;
  promptTags: Array<{
    prompt: {
      id: string;
      title: string;
      content: string;
    };
  }>;
}

export const tagService = {
  async fetchTags(): Promise<TagResponse[]> {
    const response = await fetch(`${API_BASE_URL}/tags`);
    if (!response.ok) {
      throw new Error('Failed to fetch tags');
    }
    return response.json();
  },

  async fetchTag(id: string): Promise<TagResponse> {
    const response = await fetch(`${API_BASE_URL}/tags/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch tag');
    }
    return response.json();
  },

  async createTag(data: CreateTagData): Promise<TagResponse> {
    const response = await fetch(`${API_BASE_URL}/tags`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error('Failed to create tag');
    }
    return response.json();
  },

  async updateTag(id: string, data: UpdateTagData): Promise<TagResponse> {
    const response = await fetch(`${API_BASE_URL}/tags/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error('Failed to update tag');
    }
    return response.json();
  },

  async deleteTag(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/tags/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete tag');
    }
  },
};