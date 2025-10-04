// OpenRouter API service for prompt testing

interface OpenAIConfig {
  apiKey: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

interface OpenAIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface OpenRouterResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: OpenAIMessage;
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}


class OpenAIService {
  private config: OpenAIConfig;

  constructor(config: OpenAIConfig) {
    this.config = {
      model: 'gpt-3.5-turbo',
      temperature: 0.7,
      maxTokens: 1000,
      ...config
    };
  }

  // Check if OpenRouter API is available
  static isAvailable(): boolean {
    return typeof process !== 'undefined' && !!process.env?.OPENROUTER_API_KEY;
  }

  // Get API key from environment
  static getApiKey(): string | undefined {
    return process.env?.OPENROUTER_API_KEY;
  }

  // Prepare messages for API call (structure only)
  private prepareMessages(prompt: string, userInput: string): OpenAIMessage[] {
    return [
      {
        role: 'system',
        content: prompt
      },
      {
        role: 'user',
        content: userInput
      }
    ];
  }

  // Test prompt with OpenRouter API
  async testPrompt(prompt: string, userInput: string): Promise<string> {
    if (!OpenAIService.isAvailable()) {
      throw new Error('OpenRouter API key not configured');
    }

    const messages = this.prepareMessages(prompt, userInput);

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.config.apiKey}`,
        'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : '',
        'X-Title': 'Prompter App'
      },
      body: JSON.stringify({
        model: this.config.model,
        messages,
        temperature: this.config.temperature,
        max_tokens: this.config.maxTokens
      })
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status} ${response.statusText}`);
    }

    const data: OpenRouterResponse = await response.json();
    return data.choices[0]?.message?.content || 'No response generated';
  }

  // Get available models (structure prepared)
  async getModels(): Promise<string[]> {
    // TODO: Implement model fetching
    return ['gpt-3.5-turbo', 'gpt-4', 'gpt-4-turbo-preview'];
  }

  // Estimate token count (rough approximation)
  static estimateTokens(text: string): number {
    // Rough approximation: 1 token ≈ 4 characters for English text
    return Math.ceil(text.length / 4);
  }

  // Estimate cost (structure prepared)
  static estimateCost(model: string, promptTokens: number, completionTokens: number): number {
    // Pricing as of 2024 (per 1K tokens)
    const pricing: Record<string, { prompt: number; completion: number }> = {
      'gpt-3.5-turbo': { prompt: 0.0015, completion: 0.002 },
      'gpt-4': { prompt: 0.03, completion: 0.06 },
      'gpt-4-turbo-preview': { prompt: 0.01, completion: 0.03 }
    };

    const modelPricing = pricing[model] || pricing['gpt-3.5-turbo'];
    return (promptTokens / 1000) * modelPricing.prompt + (completionTokens / 1000) * modelPricing.completion;
  }
}

// Factory function to create OpenAI service instance
export function createOpenAIService(apiKey?: string): OpenAIService | null {
  const key = apiKey || OpenAIService.getApiKey();
  if (!key) return null;

  return new OpenAIService({ apiKey: key });
}

export default OpenAIService;