import React, { FC } from 'react';
import { Project, Prompt } from '../../types';
import { Folder, FolderOpen, FileText } from 'lucide-react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';

interface ProjectTreeProps {
  projects: Project[];
  prompts: Prompt[];
  onSelect?: (id: string) => void;
  onPromptClick?: (id: string) => void;
  onDragEnd?: (result: DropResult) => void;
}

const ProjectTree: FC<ProjectTreeProps> = ({ projects, prompts, onSelect, onPromptClick, onDragEnd }) => {
  // If onDragEnd is not provided, use a no-op function
  const handleDragEnd = onDragEnd || (() => {});
  // Group prompts by projectId
  const promptsByProject: Record<string, Prompt[]> = {};
  prompts.forEach(prompt => {
    const projectId = prompt.projectId || 'unassigned';
    if (!promptsByProject[projectId]) {
      promptsByProject[projectId] = [];
    }
    promptsByProject[projectId].push(prompt);
  });

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="p-4">
        {projects.map((project) => (
          <div key={project.id} className="mb-2">
            <button
              className="flex items-center text-left p-2 hover:bg-gray-100 rounded w-full"
              onClick={() => onSelect?.(project.id)}
            >
              <Folder className="w-4 h-4 mr-2 text-blue-500" />
              <span className="font-medium">{project.name}</span>
              <span className="ml-auto text-xs text-gray-500">
                ({promptsByProject[project.id]?.length || 0})
              </span>
            </button>
            {/* Show prompts under each project */}
            <Droppable droppableId={project.id}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="ml-6 mt-1 space-y-1"
                >
                  {promptsByProject[project.id] && promptsByProject[project.id].map((prompt, index) => (
                    <Draggable key={prompt.id} draggableId={prompt.id} index={index}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          <button
                            className="flex items-center text-left p-1 text-sm text-gray-600 hover:bg-gray-50 rounded w-full"
                            onClick={(e) => {
                              e.stopPropagation();
                              onPromptClick?.(prompt.id);
                            }}
                          >
                            <FileText className="w-3 h-3 mr-2 text-gray-400" />
                            <span className="truncate">{prompt.title}</span>
                          </button>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>
        ))}
        {/* Unassigned prompts */}
        <Droppable droppableId="unassigned">
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="mt-4"
            >
              <div className="flex items-center p-2 font-medium text-gray-700">
                <FolderOpen className="w-4 h-4 mr-2" />
                Unassigned
                <span className="ml-auto text-xs text-gray-500">
                  ({promptsByProject['unassigned']?.length || 0})
                </span>
              </div>
              <div className="ml-6 mt-1 space-y-1">
                {promptsByProject['unassigned'] && promptsByProject['unassigned'].map((prompt, index) => (
                  <Draggable key={prompt.id} draggableId={prompt.id} index={index}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >
                        <button
                          className="flex items-center text-left p-1 text-sm text-gray-600 hover:bg-gray-50 rounded w-full"
                          onClick={(e) => {
                            e.stopPropagation();
                            onPromptClick?.(prompt.id);
                          }}
                        >
                          <FileText className="w-3 h-3 mr-2 text-gray-400" />
                          <span className="truncate">{prompt.title}</span>
                        </button>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            </div>
          )}
        </Droppable>
      </div>
    </DragDropContext>
  );
};

export default ProjectTree;