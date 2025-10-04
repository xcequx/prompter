import { Prompt } from '../types';

export type ExportFormat = 'text' | 'markdown' | 'json' | 'csv';

// Export single prompt
export const exportPrompt = (prompt: Prompt, format: ExportFormat): string => {
  switch (format) {
    case 'text':
      return exportPromptAsText(prompt);
    case 'markdown':
      return exportPromptAsMarkdown(prompt);
    case 'json':
      return exportPromptAsJson(prompt);
    case 'csv':
      return exportPromptAsCsv([prompt]);
    default:
      throw new Error(`Unsupported export format: ${format}`);
  }
};

// Export multiple prompts
export const exportPrompts = (prompts: Prompt[], format: ExportFormat): string => {
  switch (format) {
    case 'text':
      return exportPromptsAsText(prompts);
    case 'markdown':
      return exportPromptsAsMarkdown(prompts);
    case 'json':
      return exportPromptsAsJson(prompts);
    case 'csv':
      return exportPromptAsCsv(prompts);
    default:
      throw new Error(`Unsupported export format: ${format}`);
  }
};

// Plain text export for single prompt
const exportPromptAsText = (prompt: Prompt): string => {
  return `Title: ${prompt.title}\n\nContent:\n${prompt.content}\n\nTags: ${prompt.tags?.join(', ') || 'None'}\nModel: ${prompt.modelType || 'N/A'}\nRating: ${prompt.rating || 'N/A'}\nCreated: ${prompt.createdAt.toISOString()}`;
};

// Plain text export for multiple prompts
const exportPromptsAsText = (prompts: Prompt[]): string => {
  return prompts.map((prompt, index) =>
    `--- Prompt ${index + 1} ---\n${exportPromptAsText(prompt)}\n\n`
  ).join('');
};

// Markdown export for single prompt
const exportPromptAsMarkdown = (prompt: Prompt): string => {
  return `# ${prompt.title}\n\n${prompt.content}\n\n**Tags:** ${prompt.tags?.join(', ') || 'None'}\n\n**Model:** ${prompt.modelType || 'N/A'}\n\n**Rating:** ${'★'.repeat(prompt.rating || 0)}\n\n**Created:** ${prompt.createdAt.toISOString()}`;
};

// Markdown export for multiple prompts
const exportPromptsAsMarkdown = (prompts: Prompt[]): string => {
  return prompts.map((prompt, index) =>
    `## ${index + 1}. ${prompt.title}\n\n${prompt.content}\n\n**Tags:** ${prompt.tags?.join(', ') || 'None'}\n\n**Model:** ${prompt.modelType || 'N/A'}\n\n**Rating:** ${'★'.repeat(prompt.rating || 0)}\n\n**Created:** ${prompt.createdAt.toISOString()}\n\n---\n\n`
  ).join('');
};

// JSON export for single prompt
const exportPromptAsJson = (prompt: Prompt): string => {
  return JSON.stringify(prompt, null, 2);
};

// JSON export for multiple prompts
const exportPromptsAsJson = (prompts: Prompt[]): string => {
  return JSON.stringify(prompts, null, 2);
};

// CSV export
const exportPromptAsCsv = (prompts: Prompt[]): string => {
  const headers = ['ID', 'Title', 'Content', 'Tags', 'Model Type', 'Rating', 'Usage Frequency', 'Created At', 'Updated At'];
  const rows = prompts.map(prompt => [
    prompt.id,
    `"${prompt.title.replace(/"/g, '""')}"`,
    `"${prompt.content.replace(/"/g, '""')}"`,
    `"${prompt.tags?.join('; ') || ''}"`,
    prompt.modelType || '',
    prompt.rating?.toString() || '',
    prompt.usageFrequency?.toString() || '',
    prompt.createdAt.toISOString(),
    prompt.updatedAt.toISOString()
  ]);

  return [headers, ...rows].map(row => row.join(',')).join('\n');
};

// Copy to clipboard
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
};

// Download file
export const downloadFile = (content: string, filename: string, mimeType: string = 'text/plain') => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

// Generate share link for prompt
export const generateShareLink = (promptId: string): string => {
  return `${window.location.origin}/prompts/${promptId}`;
};

// Import functions
export const importPromptsFromJson = (jsonString: string): Prompt[] => {
  try {
    const data = JSON.parse(jsonString);
    if (Array.isArray(data)) {
      return data.map(item => ({
        ...item,
        createdAt: new Date(item.createdAt),
        updatedAt: new Date(item.updatedAt)
      }));
    } else {
      return [{
        ...data,
        createdAt: new Date(data.createdAt),
        updatedAt: new Date(data.updatedAt)
      }];
    }
  } catch {
    throw new Error('Invalid JSON format');
  }
};

export const importPromptsFromCsv = (csvString: string): Prompt[] => {
  const lines = csvString.split('\n').filter(line => line.trim());
  if (lines.length < 2) throw new Error('CSV must have at least a header row and one data row');

  const headers = lines[0].split(',').map(h => h.trim());
  const requiredHeaders = ['ID', 'Title', 'Content'];

  requiredHeaders.forEach(required => {
    if (!headers.includes(required)) {
      throw new Error(`CSV must contain '${required}' column`);
    }
  });

  const prompts: Prompt[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = parseCsvLine(lines[i]);
    if (values.length !== headers.length) continue;

    const prompt: Prompt = {
      id: values[headers.indexOf('ID')]?.trim() || '',
      title: values[headers.indexOf('Title')]?.replace(/^"|"$/g, '').replace(/""/g, '"') || '',
      content: values[headers.indexOf('Content')]?.replace(/^"|"$/g, '').replace(/""/g, '"') || '',
      tags: values[headers.indexOf('Tags')]?.replace(/^"|"$/g, '').split(';').map(t => t.trim()).filter(t => t) || undefined,
      modelType: values[headers.indexOf('Model Type')]?.trim() || undefined,
      rating: values[headers.indexOf('Rating')]?.trim() ? parseInt(values[headers.indexOf('Rating')].trim()) : undefined,
      usageFrequency: values[headers.indexOf('Usage Frequency')]?.trim() ? parseInt(values[headers.indexOf('Usage Frequency')].trim()) : undefined,
      createdAt: new Date(values[headers.indexOf('Created At')]?.trim() || Date.now()),
      updatedAt: new Date(values[headers.indexOf('Updated At')]?.trim() || Date.now())
    };

    if (prompt.id && prompt.title && prompt.content) {
      prompts.push(prompt);
    }
  }

  return prompts;
};

// Helper function to parse CSV line handling quoted values
const parseCsvLine = (line: string): string[] => {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++; // Skip next quote
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }

  result.push(current);
  return result;
};