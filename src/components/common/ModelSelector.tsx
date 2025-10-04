import React, { FC } from 'react';

interface ModelSelectorProps {
  selectedModel: string;
  models: string[];
  onChange: (model: string) => void;
}

const ModelSelector: FC<ModelSelectorProps> = ({ selectedModel, models, onChange }) => {
  return (
    <select
      className="p-2 border rounded"
      value={selectedModel}
      onChange={(e) => onChange(e.target.value)}
    >
      {models.map((model) => (
        <option key={model} value={model}>
          {model}
        </option>
      ))}
    </select>
  );
};

export default ModelSelector;