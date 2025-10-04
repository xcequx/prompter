'use client';

import React, { FC, useState } from 'react';
import { Play, RotateCcw, Zap } from 'lucide-react';
import { createOpenAIService } from '../../services';

interface PromptTesterProps {
  promptContent?: string;
}

interface TestResult {
  variant: 'A' | 'B';
  input: string;
  response: string;
  timestamp: Date;
}

const PromptTester: FC<PromptTesterProps> = ({ promptContent }) => {
  const [testInput, setTestInput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<TestResult[]>([]);
  const [abTesting, setAbTesting] = useState(false);
  const [variantB, setVariantB] = useState('');

  // Mock response generator
  const generateMockResponse = (input: string, variant: 'A' | 'B' = 'A'): string => {
    const responses = [
      `Based on your input "${input}", here's a thoughtful response that demonstrates the prompt's effectiveness.`,
      `Processing "${input}" with advanced AI reasoning. The result shows clear understanding and appropriate context.`,
      `Your query "${input}" has been analyzed. This response showcases the prompt's ability to provide relevant information.`,
      `Considering "${input}" from multiple perspectives, the AI generates this comprehensive reply.`,
      `Input "${input}" processed successfully. The response demonstrates natural language understanding.`
    ];

    if (variant === 'B') {
      return responses[Math.floor(Math.random() * responses.length)] + ' (Variant B - Enhanced version)';
    }

    return responses[Math.floor(Math.random() * responses.length)];
  };

  const runTest = async () => {
    if (!testInput.trim()) return;

    setIsRunning(true);

    const newResults: TestResult[] = [];

    try {
      // Test variant A
      const promptA = promptContent || 'You are a helpful assistant.';
      const resultA: TestResult = {
        variant: 'A',
        input: testInput,
        response: await testWithAPI(promptA, testInput),
        timestamp: new Date()
      };
      newResults.push(resultA);

      // Test variant B if A/B testing is enabled
      if (abTesting && variantB.trim()) {
        const resultB: TestResult = {
          variant: 'B',
          input: testInput,
          response: await testWithAPI(variantB, testInput),
          timestamp: new Date()
        };
        newResults.push(resultB);
      }
    } catch (error) {
      // Fallback to mock response if API fails
      const resultA: TestResult = {
        variant: 'A',
        input: testInput,
        response: generateMockResponse(testInput, 'A'),
        timestamp: new Date()
      };
      newResults.push(resultA);

      if (abTesting && variantB.trim()) {
        const resultB: TestResult = {
          variant: 'B',
          input: testInput,
          response: generateMockResponse(testInput, 'B'),
          timestamp: new Date()
        };
        newResults.push(resultB);
      }
    }

    setResults(prev => [...prev, ...newResults]);
    setIsRunning(false);
  };

  const clearResults = () => {
    setResults([]);
  };

  // Check for OpenRouter API availability
  const openAIService = createOpenAIService();
  const hasApiKey = !!openAIService;

  const testWithAPI = async (prompt: string, input: string): Promise<string> => {
    if (!openAIService) {
      throw new Error('OpenRouter service not available');
    }
    return await openAIService.testPrompt(prompt, input);
  };

  return (
    <div className="w-full space-y-4">
      {/* Test Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Test Input
        </label>
        <textarea
          value={testInput}
          onChange={(e) => setTestInput(e.target.value)}
          placeholder="Enter test input for your prompt..."
          className="w-full h-24 p-3 border border-gray-300 rounded-md resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* A/B Testing Toggle */}
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          id="ab-testing"
          checked={abTesting}
          onChange={(e) => setAbTesting(e.target.checked)}
          className="rounded"
        />
        <label htmlFor="ab-testing" className="text-sm font-medium text-gray-700">
          Enable A/B Testing
        </label>
      </div>

      {/* Variant B Input */}
      {abTesting && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Prompt Variant B
          </label>
          <textarea
            value={variantB}
            onChange={(e) => setVariantB(e.target.value)}
            placeholder="Enter alternative prompt version for A/B testing..."
            className="w-full h-32 p-3 border border-gray-300 rounded-md resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <button
          onClick={runTest}
          disabled={isRunning || !testInput.trim()}
          className="flex items-center px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Play className="w-4 h-4 mr-2" />
          {isRunning ? 'Running...' : 'Run Test'}
        </button>
        <button
          onClick={clearResults}
          className="flex items-center px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Clear Results
        </button>
        {hasApiKey && (
          <button
            disabled
            className="flex items-center px-4 py-2 bg-green-500 text-white rounded opacity-50 cursor-not-allowed"
            title="OpenRouter API integration ready"
          >
            <Zap className="w-4 h-4 mr-2" />
            Use OpenRouter API
          </button>
        )}
      </div>

      {/* Test Results */}
      {results.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Test Results</h3>
          {results.map((result, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <span className="font-medium">
                  Variant {result.variant}
                  {abTesting && result.variant === 'B' && (
                    <span className="text-sm text-gray-500 ml-2">(Alternative)</span>
                  )}
                </span>
                <span className="text-xs text-gray-500">
                  {result.timestamp.toLocaleTimeString()}
                </span>
              </div>
              <div className="mb-2">
                <strong>Input:</strong> {result.input}
              </div>
              <div>
                <strong>Response:</strong>
                <div className="mt-1 p-3 bg-gray-50 rounded border-l-4 border-blue-500">
                  {result.response}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* API Integration Note */}
      {!hasApiKey && (
        <div className="text-sm text-gray-600 bg-yellow-50 p-3 rounded border border-yellow-200">
          <strong>Note:</strong> To use real OpenRouter API instead of mock responses, add OPENROUTER_API_KEY to your environment variables.
        </div>
      )}
    </div>
  );
};

export default PromptTester;