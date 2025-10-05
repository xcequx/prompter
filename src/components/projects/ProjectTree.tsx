import React, { FC } from 'react';
import { Project, Prompt } from '../../types';
import { Folder } from 'lucide-react';

interface ProjectTreeProps {
  projects: Project[];
  prompts: Prompt[];
  onSelect?: (id: string) => void;
}

const ProjectTree: FC<ProjectTreeProps> = ({ projects, prompts, onSelect }) => {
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
    <div className="bg-white border border-gray-300 rounded">
      {/* Projects Table */}
      <table className="w-full">
        <thead className="bg-gray-100 border-b border-gray-300">
          <tr>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Project Name</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Description</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Prompts Count</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.id} className="border-b border-gray-200 hover:bg-gray-50">
              <td className="px-4 py-2">
                <div className="flex items-center">
                  <Folder className="w-4 h-4 mr-2 text-blue-500" />
                  <span className="font-medium">{project.name}</span>
                </div>
              </td>
              <td className="px-4 py-2 text-sm text-gray-600">
                {project.description || '-'}
              </td>
              <td className="px-4 py-2 text-sm">
                {promptsByProject[project.id]?.length || 0}
              </td>
              <td className="px-4 py-2">
                <button
                  onClick={() => onSelect?.(project.id)}
                  className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
          {projects.length === 0 && (
            <tr>
              <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                No projects found. Create your first project.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProjectTree;