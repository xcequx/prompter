'use client';

import React, { FC, useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import ReactMarkdown from 'react-markdown';
import { Download, Copy, Share2 } from 'lucide-react';
import PromptTester from './PromptTester';
import { exportPrompt, copyToClipboard, downloadFile, generateShareLink } from '../../utils/exportImport';
import { Prompt } from '../../types';

const Editor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

interface PromptEditorProps {
  value: string;
  onChange: (value: string) => void;
  prompt?: Prompt; // Optional full prompt object for export functionality
}

type TabType = 'edit' | 'preview' | 'test';

const PromptEditor: FC<PromptEditorProps> = ({ value, onChange, prompt }) => {
  const [activeTab, setActiveTab] = useState<TabType>('edit');
  const tokenCount = value.split(/\s+/).filter(word => word.length > 0).length;

  // Autosave functionality
  useEffect(() => {
    const autosaveInterval = setInterval(() => {
      if (value.trim()) {
        const autosaveKey = prompt?.id ? `autosave_${prompt.id}` : 'autosave_draft';
        localStorage.setItem(autosaveKey, JSON.stringify({
          content: value,
          timestamp: Date.now(),
          promptId: prompt?.id
        }));
      }
    }, 30000); // Save every 30 seconds

    return () => clearInterval(autosaveInterval);
  }, [value, prompt?.id]);

  // Load autosaved content on mount
  useEffect(() => {
    if (!value && prompt?.id) {
      const autosaveKey = `autosave_${prompt.id}`;
      const saved = localStorage.getItem(autosaveKey);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          // Only load if saved within last 24 hours
          if (Date.now() - parsed.timestamp < 24 * 60 * 60 * 1000) {
            onChange(parsed.content);
          }
        } catch {
          // Invalid JSON, ignore
        }
      }
    }
  }, [prompt?.id, onChange, value]);

  const handleCopy = async () => {
    const success = await copyToClipboard(value);
    if (success) {
      // Could add a toast notification here
    }
  };

  const handleDownload = (format: 'text' | 'markdown' | 'json') => () => {
    if (!prompt) return;

    const content = exportPrompt(prompt, format);
    const extension = format === 'text' ? 'txt' : format;
    const filename = prompt.title ? `${prompt.title}.${extension}` : `prompt.${extension}`;
    downloadFile(content, filename, `text/${format === 'text' ? 'plain' : format}`);
  };

  const handleShare = () => {
    if (!prompt) return;

    const link = generateShareLink(prompt.id);
    copyToClipboard(link);
    // Could add a toast notification here
  };

  useEffect(() => {
    // Register custom language for prompt with variable highlighting and basic markdown support
    if (typeof window !== 'undefined') {
      import('monaco-editor').then((monaco) => {
        monaco.languages.register({ id: 'prompt' });
        monaco.languages.setMonarchTokensProvider('prompt', {
          tokenizer: {
            root: [
              [/{{.*?}}/, 'variable'],
              [/#+\s/, 'header'],
              [/\*\*.*?\*\*/, 'bold'],
              [/\*.*?\*/, 'italic'],
              [/`.*?`/, 'code'],
              [/./, 'text']
            ]
          }
        });

        // Define theme
        monaco.editor.defineTheme('promptTheme', {
          base: 'vs',
          inherit: true,
          rules: [
            { token: 'variable', foreground: 'ff0000', fontStyle: 'bold' },
            { token: 'header', foreground: '0000ff' },
            { token: 'bold', fontStyle: 'bold' },
            { token: 'italic', fontStyle: 'italic' },
            { token: 'code', foreground: '008000' }
          ],
          colors: {
            'editor.background': '#f5f5f5'
          }
        });
      });
    }
  }, []);

  const tabs = [
    { id: 'edit' as TabType, label: 'Edit' },
    { id: 'preview' as TabType, label: 'Preview' },
    { id: 'test' as TabType, label: 'Test' }
  ];

  return (
    <div className="w-full">
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 dark:border-gray-700 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2">
          {prompt && (
            <>
              <button
                onClick={handleCopy}
                className="p-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100"
                title="Copy content to clipboard"
              >
                <Copy size={14} />
              </button>
              <button
                onClick={handleDownload('text')}
                className="p-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100"
                title="Download as text"
              >
                <Download size={14} />
              </button>
              <button
                onClick={handleShare}
                className="p-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100"
                title="Copy share link"
              >
                <Share2 size={14} />
              </button>
            </>
          )}
          <span className="text-sm text-gray-600 dark:text-gray-400">Tokens: {tokenCount}</span>
        </div>
      </div>

      {/* Tab Content */}
      <div className="min-h-[300px]">
        {activeTab === 'edit' && (
          <Editor
            height="256px"
            language="prompt"
            theme="promptTheme"
            value={value}
            onChange={(val) => onChange(val || '')}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              wordWrap: 'on',
              automaticLayout: true,
              scrollBeyondLastLine: false
            }}
          />
        )}

        {activeTab === 'preview' && (
          <div className="w-full h-64 p-4 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white overflow-auto">
            <ReactMarkdown>{value}</ReactMarkdown>
          </div>
        )}

        {activeTab === 'test' && (
          <PromptTester promptContent={value} />
        )}
      </div>
    </div>
  );
};

export default PromptEditor;