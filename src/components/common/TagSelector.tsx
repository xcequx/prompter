import React, { FC } from 'react';

interface TagSelectorProps {
  selectedTags: string[];
  availableTags: string[];
  onChange: (tags: string[]) => void;
}

const TagSelector: FC<TagSelectorProps> = ({ selectedTags, availableTags, onChange }) => {
  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      onChange(selectedTags.filter((t) => t !== tag));
    } else {
      onChange([...selectedTags, tag]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {availableTags.map((tag) => (
        <button
          key={tag}
          className={`px-3 py-1 rounded border ${
            selectedTags.includes(tag) ? 'bg-blue-500 text-white' : 'bg-gray-100'
          }`}
          onClick={() => toggleTag(tag)}
        >
          {tag}
        </button>
      ))}
    </div>
  );
};

export default TagSelector;