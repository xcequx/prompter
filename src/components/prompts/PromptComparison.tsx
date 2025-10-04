'use client';

import React, { FC } from 'react';
import { ArrowRight, Copy } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface PromptVersion {
  id: string;
  title: string;
  content: string;
  version?: string;
}

interface PromptComparisonProps {
  promptA: PromptVersion;
  promptB: PromptVersion;
  onSelectVersion?: (version: PromptVersion) => void;
}

const PromptComparison: FC<PromptComparisonProps> = ({
  promptA,
  promptB,
  onSelectVersion
}) => {
  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  const getTokenCount = (content: string) => {
    return content.split(/\s+/).filter(word => word.length > 0).length;
  };

  const getWordCount = (content: string) => {
    return content.split(/\s+/).filter(word => word.length > 0).length;
  };

  const getCharacterCount = (content: string) => {
    return content.length;
  };

  return (
    <div className="w-full">
      <div className="mb-4">
        <h2 className="text-xl font-semibold mb-2">Prompt Comparison</h2>
        <p className="text-gray-600">Compare different versions of your prompts side-by-side</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Version A */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-blue-50 px-4 py-3 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-blue-800">{promptA.title}</h3>
                {promptA.version && (
                  <span className="text-sm text-blue-600">Version {promptA.version}</span>
                )}
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => copyToClipboard(promptA.content)}
                  className="p-1 text-gray-500 hover:text-gray-700"
                  title="Copy to clipboard"
                >
                  <Copy className="w-4 h-4" />
                </button>
                {onSelectVersion && (
                  <button
                    onClick={() => onSelectVersion(promptA)}
                    className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Select
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="p-4">
            <div className="mb-3 flex justify-between text-sm text-gray-600">
              <span>Tokens: {getTokenCount(promptA.content)}</span>
              <span>Words: {getWordCount(promptA.content)}</span>
              <span>Chars: {getCharacterCount(promptA.content)}</span>
            </div>

            <div className="prose prose-sm max-w-none">
              <ReactMarkdown>{promptA.content}</ReactMarkdown>
            </div>
          </div>
        </div>

        {/* Version B */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-green-50 px-4 py-3 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-green-800">{promptB.title}</h3>
                {promptB.version && (
                  <span className="text-sm text-green-600">Version {promptB.version}</span>
                )}
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => copyToClipboard(promptB.content)}
                  className="p-1 text-gray-500 hover:text-gray-700"
                  title="Copy to clipboard"
                >
                  <Copy className="w-4 h-4" />
                </button>
                {onSelectVersion && (
                  <button
                    onClick={() => onSelectVersion(promptB)}
                    className="px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600"
                  >
                    Select
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="p-4">
            <div className="mb-3 flex justify-between text-sm text-gray-600">
              <span>Tokens: {getTokenCount(promptB.content)}</span>
              <span>Words: {getWordCount(promptB.content)}</span>
              <span>Chars: {getCharacterCount(promptB.content)}</span>
            </div>

            <div className="prose prose-sm max-w-none">
              <ReactMarkdown>{promptB.content}</ReactMarkdown>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Summary */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold mb-3">Comparison Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {getTokenCount(promptA.content) - getTokenCount(promptB.content)}
            </div>
            <div className="text-sm text-gray-600">Token Difference (A - B)</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {getWordCount(promptA.content) - getWordCount(promptB.content)}
            </div>
            <div className="text-sm text-gray-600">Word Difference (A - B)</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {(() => {
                const diff = getTokenCount(promptA.content) - getTokenCount(promptB.content);
                const max = Math.max(getTokenCount(promptA.content), getTokenCount(promptB.content));
                return max > 0 ? ((diff / max) * 100).toFixed(1) + '%' : '0.0%';
              })()}
            </div>
            <div className="text-sm text-gray-600">Relative Token Change</div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      {onSelectVersion && (
        <div className="mt-4 flex justify-center space-x-4">
          <button
            onClick={() => onSelectVersion(promptA)}
            className="flex items-center px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            <ArrowRight className="w-4 h-4 mr-2" />
            Use Version A
          </button>
          <button
            onClick={() => onSelectVersion(promptB)}
            className="flex items-center px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            <ArrowRight className="w-4 h-4 mr-2" />
            Use Version B
          </button>
        </div>
      )}
    </div>
  );
};

export default PromptComparison;