import React from 'react';
import { Project } from '../types';
import { Table } from './Table';
import { cn } from '../lib/utils';
import { Calendar, Tag, DollarSign, Clock } from 'lucide-react';

interface ProjectsProps {
  projects: Project[];
}

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  return (
    <div className="glass-card mb-8">
      <div className="p-6 border-b border-border flex justify-between items-center">
        <h2 className="text-xl font-bold">Active Projects</h2>
        <div className="flex bg-slate-900 rounded-lg p-1 gap-1">
          <button className="px-3 py-1 text-xs font-medium bg-slate-800 text-text-primary rounded-md">All</button>
          <button className="px-3 py-1 text-xs font-medium text-secondary hover:text-text-primary transition-colors">In Progress</button>
          <button className="px-3 py-1 text-xs font-medium text-secondary hover:text-text-primary transition-colors">Upcoming</button>
        </div>
      </div>
      <Table headers={['Project', 'Date', 'Type', 'Budget', 'Status']}>
        {projects.length === 0 ? (
          <tr>
            <td colSpan={5} className="px-4 py-8 text-center text-secondary">
              No projects found. Start by planning an event!
            </td>
          </tr>
        ) : (
          projects.map((project) => (
            <tr key={project.id} className="hover:bg-slate-800/50 transition-colors">
              <td className="px-4 py-4">
                <div className="font-medium">{project.name}</div>
                {project.setup && (
                  <div className="text-[10px] text-primary font-bold uppercase tracking-widest mt-1 opacity-80">
                    Vision: {project.setup}
                  </div>
                )}
              </td>
              <td className="px-4 py-4 text-secondary flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {new Date(project.date).toLocaleDateString()}
              </td>
              <td className="px-4 py-4 text-secondary flex items-center gap-2">
                <Tag className="w-4 h-4" />
                {project.type}
              </td>
              <td className="px-4 py-4 font-mono text-primary flex items-center gap-1">
                <DollarSign className="w-4 h-4" />
                {project.budget.toLocaleString()}
              </td>
              <td className="px-4 py-4">
                <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 w-fit",
                  project.status === 'Completed' ? "bg-emerald-500/10 text-emerald-400" :
                  project.status === 'In Progress' ? "bg-cyan-500/10 text-cyan-400" :
                  "bg-amber-500/10 text-amber-400"
                )}>
                  {project.status === 'In Progress' && <Clock className="w-3 h-3 animate-pulse" />}
                  {project.status}
                </span>
              </td>
            </tr>
          ))
        )}
      </Table>
    </div>
  );
};
