import React, { FC } from 'react';
import { Download, Copy, Share2 } from 'lucide-react';
import { Prompt } from '../../types';
import { exportPrompt, copyToClipboard, downloadFile, generateShareLink } from '../../utils/exportImport';

interface PromptCardProps extends Prompt {
  onClick?: () => void;
}

const PromptCard: FC<PromptCardProps> = ({ id, title, content, tags, onClick, ...promptData }) => {
  const prompt: Prompt = { id, title, content, tags, ...promptData };

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const success = await copyToClipboard(exportPrompt(prompt, 'text'));
    if (success) {
      // Could add a toast notification here
    }
  };

  const handleDownload = (format: 'text' | 'markdown' | 'json') => (e: React.MouseEvent) => {
    e.stopPropagation();
    const content = exportPrompt(prompt, format);
    const extension = format === 'text' ? 'txt' : format;
    downloadFile(content, `${title}.${extension}`, `text/${format === 'text' ? 'plain' : format}`);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    const link = generateShareLink(id);
    copyToClipboard(link);
    // Could add a toast notification here
  };

  return (
    <div className="border rounded p-4 cursor-pointer hover:shadow-md relative group" onClick={onClick}>
      <h3 className="font-bold">{title}</h3>
      <p className="text-sm text-gray-600">{content.substring(0, 100)}...</p>
      <div className="flex flex-wrap mt-2">
        {tags?.map((tag) => (
          <span key={tag} className="bg-blue-100 text-blue-800 px-2 py-1 rounded mr-1 text-xs">{tag}</span>
        ))}
      </div>

      {/* Action buttons - visible on hover */}
      <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={handleCopy}
          className="p-1 bg-gray-100 hover:bg-gray-200 rounded text-gray-600 hover:text-gray-800"
          title="Copy to clipboard"
        >
          <Copy size={14} />
        </button>
        <button
          onClick={handleDownload('text')}
          className="p-1 bg-gray-100 hover:bg-gray-200 rounded text-gray-600 hover:text-gray-800"
          title="Download as text"
        >
          <Download size={14} />
        </button>
        <button
          onClick={handleShare}
          className="p-1 bg-gray-100 hover:bg-gray-200 rounded text-gray-600 hover:text-gray-800"
          title="Copy share link"
        >
          <Share2 size={14} />
        </button>
      </div>
    </div>
  );
};

export default PromptCard;