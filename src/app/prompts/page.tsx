'use client';

import React, { useState, useEffect } from 'react';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import Footer from '../../components/layout/Footer';
import PromptList from '../../components/prompts/PromptList';
import PromptEditor from '../../components/prompts/PromptEditor';
import { useStore } from '../../store';

export default function PromptsPage() {
  const { prompts, fetchPrompts, selectedPrompt, setSelectedPrompt, createPrompt, updatePromptAsync } = useStore();
  const [editorValue, setEditorValue] = useState('');
  const [newPromptTitle, setNewPromptTitle] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    fetchPrompts();
  }, [fetchPrompts]);

  const handlePromptClick = (id: string) => {
    setSelectedPrompt(prompts.find(p => p.id === id) || null);
    const prompt = prompts.find(p => p.id === id);
    if (prompt) {
      setEditorValue(prompt.content);
      setNewPromptTitle(prompt.title);
    }
  };

  const handleCreatePrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPromptTitle.trim() || !editorValue.trim()) return;

    await createPrompt({
      title: newPromptTitle,
      content: editorValue,
    });

    setNewPromptTitle('');
    setEditorValue('');
    setIsCreating(false);
  };

  const handleUpdatePrompt = async () => {
    if (!selectedPrompt || !newPromptTitle.trim() || !editorValue.trim()) return;

    await updatePromptAsync(selectedPrompt.id, {
      title: newPromptTitle,
      content: editorValue,
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4">
          <h2 className="text-2xl font-bold mb-4">Prompts</h2>
          <div className="flex gap-4">
            <div className="flex-1">
              <PromptList onPromptClick={handlePromptClick} />
              <div className="mt-4">
                {!isCreating ? (
                  <button
                    onClick={() => setIsCreating(true)}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Create New Prompt
                  </button>
                ) : (
                  <form onSubmit={handleCreatePrompt} className="space-y-4 p-4 border rounded">
                    <div>
                      <label className="block text-sm font-medium mb-1">Title</label>
                      <input
                        type="text"
                        value={newPromptTitle}
                        onChange={(e) => setNewPromptTitle(e.target.value)}
                        className="w-full p-2 border rounded"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Content</label>
                      <textarea
                        value={editorValue}
                        onChange={(e) => setEditorValue(e.target.value)}
                        className="w-full p-2 border rounded h-32"
                        required
                      />
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                      >
                        Create
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsCreating(false)}
                        className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
            <div className="flex-1">
              {selectedPrompt && (
                <div className="mb-4 p-4 border rounded">
                  <h3 className="text-lg font-medium mb-2">Edit Prompt</h3>
                  <div className="mb-2">
                    <label className="block text-sm font-medium mb-1">Title</label>
                    <input
                      type="text"
                      value={newPromptTitle}
                      onChange={(e) => setNewPromptTitle(e.target.value)}
                      className="w-full p-2 border rounded"
                    />
                  </div>
                  <button
                    onClick={handleUpdatePrompt}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Update
                  </button>
                </div>
              )}
              <PromptEditor
                value={editorValue}
                onChange={setEditorValue}
                prompt={selectedPrompt || undefined}
              />
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}