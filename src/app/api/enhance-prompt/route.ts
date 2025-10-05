import { NextRequest } from 'next/server';
import { handleApiError, successResponse, ApiError } from '../../../lib/api-error';
import { z } from 'zod';

const enhancePromptSchema = z.object({
  prompt: z.string().min(1, 'Prompt is required'),
  enhancementType: z.enum(['improve', 'shorten', 'expand', 'clarify', 'optimize'], {
    message: 'Invalid enhancement type',
  }),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt, enhancementType } = enhancePromptSchema.parse(body);

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      throw new ApiError(
        500,
        'OpenRouter API key not configured. Please set OPENROUTER_API_KEY in your environment variables.'
      );
    }

    const enhancementPrompts: Record<string, string> = {
      improve: `You are an expert prompt engineer. Improve this prompt to be more effective, clear, and well-structured. Maintain the original intent but enhance clarity, specificity, and structure. Return only the improved prompt without any explanation.

Original prompt: ${prompt}`,

      shorten: `You are an expert prompt engineer. Make this prompt more concise while preserving all essential information and intent. Remove redundancy and unnecessary words. Return only the shortened prompt without any explanation.

Original prompt: ${prompt}`,

      expand: `You are an expert prompt engineer. Expand this prompt with more specific details, examples, and context to make it more comprehensive and effective. Return only the expanded prompt without any explanation.

Original prompt: ${prompt}`,

      clarify: `You are an expert prompt engineer. Clarify the intent and requirements of this prompt. Make the purpose, context, and expected outcomes more explicit. Return only the clarified prompt without any explanation.

Original prompt: ${prompt}`,

      optimize: `You are an expert prompt engineer. Optimize this prompt for modern AI language models. Structure it with clear sections and best practices. Return only the optimized prompt without any explanation.

Original prompt: ${prompt}`
    };

    const systemPrompt = enhancementPrompts[enhancementType] || enhancementPrompts.improve;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
        'X-Title': 'Prompter App'
      },
      body: JSON.stringify({
        model: 'openai/gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: systemPrompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new ApiError(
        response.status,
        `OpenRouter API error: ${errorData.error?.message || response.statusText}`
      );
    }

    const data = await response.json();
    const enhancedPrompt = data.choices[0]?.message?.content || prompt;

    return successResponse({ enhancedPrompt });
  } catch (error) {
    return handleApiError(error);
  }
}