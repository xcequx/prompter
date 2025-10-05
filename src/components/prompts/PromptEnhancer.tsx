'use client';

import React, { FC, useState } from 'react';
import { Sparkles, Loader2, CheckCircle, XCircle } from 'lucide-react';
import { createOpenAIService } from '../../services/openai';

interface PromptEnhancerProps {
  promptContent: string;
  onEnhanced: (enhancedContent: string) => void;
}

type EnhancementType = 'improve' | 'shorten' | 'expand' | 'clarify' | 'optimize';

const PromptEnhancer: FC<PromptEnhancerProps> = ({ promptContent, onEnhanced }) => {
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [enhancementType, setEnhancementType] = useState<EnhancementType>('improve');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const enhancementOptions = [
    { value: 'improve' as EnhancementType, label: 'Improve Quality', description: 'Enhance clarity, structure, and effectiveness' },
    { value: 'shorten' as EnhancementType, label: 'Make Shorter', description: 'Condense while keeping key information' },
    { value: 'expand' as EnhancementType, label: 'Make More Detailed', description: 'Add more context and specificity' },
    { value: 'clarify' as EnhancementType, label: 'Clarify Intent', description: 'Make the purpose and requirements clearer' },
    { value: 'optimize' as EnhancementType, label: 'Optimize for AI', description: 'Structure for better AI responses' }
  ];

  const getEnhancementPrompt = (type: EnhancementType, originalPrompt: string): string => {
    const prompts = {
      improve: `You are an expert prompt engineer. Improve this prompt to be more effective, clear, and well-structured. Maintain the original intent but enhance clarity, specificity, and structure. Return only the improved prompt without any explanation or additional text.

Original prompt: ${originalPrompt}`,

      shorten: `You are an expert prompt engineer. Make this prompt more concise while preserving all essential information and intent. Remove redundancy and unnecessary words. Return only the shortened prompt without any explanation.

Original prompt: ${originalPrompt}`,

      expand: `You are an expert prompt engineer. Expand this prompt with more specific details, examples, and context to make it more comprehensive and effective. Add relevant guidance that would help an AI provide better responses. Return only the expanded prompt without any explanation.

Original prompt: ${originalPrompt}`,

      clarify: `You are an expert prompt engineer. Clarify the intent and requirements of this prompt. Make the purpose, context, and expected outcomes more explicit. Add specific instructions that remove ambiguity. Return only the clarified prompt without any explanation.

Original prompt: ${originalPrompt}`,

      optimize: `You are an expert prompt engineer. Optimize this prompt for modern AI language models. Structure it with clear sections, specific formatting instructions, and techniques that improve response quality. Include best practices for prompt engineering. Return only the optimized prompt without any explanation.

Original prompt: ${originalPrompt}`
    };

    return prompts[type];
  };

  const handleEnhance = async () => {
    if (!promptContent.trim()) {
      setError('Please enter a prompt to enhance');
      return;
    }

    setIsEnhancing(true);
    setError(null);
    setSuccess(false);

    try {
      const openaiService = createOpenAIService();
      if (!openaiService) {
        throw new Error('AI service not configured. Please check your API key.');
      }

      const enhancementPrompt = getEnhancementPrompt(enhancementType, promptContent);
      const enhancedPrompt = await openaiService.testPrompt(enhancementPrompt, '');

      // Clean up the response (remove any extra text that might have been added)
      const cleanedPrompt = enhancedPrompt.trim();

      onEnhanced(cleanedPrompt);
      setSuccess(true);

      // Reset success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to enhance prompt');
    } finally {
      setIsEnhancing(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
      <div className="flex items-center mb-4">
        <Sparkles className="w-5 h-5 text-purple-500 mr-2" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">AI Prompt Enhancer</h3>
      </div>

      <div className="space-y-4">
        {/* Enhancement Type Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Enhancement Type
          </label>
          <select
            value={enhancementType}
            onChange={(e) => setEnhancementType(e.target.value as EnhancementType)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 dark:bg-gray-700 dark:text-white"
            disabled={isEnhancing}
          >
            {enhancementOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {enhancementOptions.find(opt => opt.value === enhancementType)?.description}
          </p>
        </div>

        {/* Enhance Button */}
        <button
          onClick={handleEnhance}
          disabled={isEnhancing || !promptContent.trim()}
          className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isEnhancing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Enhancing...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Enhance Prompt
            </>
          )}
        </button>

        {/* Status Messages */}
        {error && (
          <div className="flex items-center p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <XCircle className="w-5 h-5 text-red-500 mr-2 flex-shrink-0" />
            <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
          </div>
        )}

        {success && (
          <div className="flex items-center p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" />
            <p className="text-sm text-green-700 dark:text-green-300">Prompt enhanced successfully!</p>
          </div>
        )}

        {/* Info */}
        <div className="text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
          <p className="font-medium mb-1">💡 Tip:</p>
          <p>The AI will analyze your prompt and apply the selected enhancement while preserving the original intent and meaning.</p>
        </div>
      </div>
    </div>
  );
};

export default PromptEnhancer;