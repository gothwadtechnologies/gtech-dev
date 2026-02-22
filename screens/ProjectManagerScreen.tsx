
import React, { useState } from 'react';
import { Plus, Clock, ArrowRight, MoreVertical } from 'lucide-react';
import { Project } from '../types';
import { themeClasses } from '../theme/styles';

const ProjectManagerScreen: React.FC = () => {
  const [projects] = useState<Project[]>([
    { id: '1', name: 'Gothwad CRM', description: 'Internal tool for client management', status: 'In Progress', deadline: '2024-08-15', members: ['m1', 'm2'], progress: 65 },
    { id: '2', name: 'HealthSync App', description: 'Medical appointment booking platform', status: 'Completed', deadline: '2024-06-20', members: ['m1', 'm3', 'm4'], progress: 100 },
    { id: '3', name: 'CryptoVault', description: 'Web3 portfolio manager', status: 'Maintenance', deadline: '2024-12-01', members: ['m2', 'm5'], progress: 40 },
  ]);

  return (
    <div className={`p-4 space-y-4 relative min-h-full ${themeClasses.screen}`}>
      <div className="flex justify-between items-center mb-2 px-1">
        <h2 className={`text-xl font-bold ${themeClasses.textPrimary}`}>Active Projects</h2>
        <button className={`p-2 rounded-full ${themeClasses.card} transition-colors`}>
          <Clock size={18} className={themeClasses.textPrimary} />
        </button>
      </div>

      <div className="space-y-4">
        {projects.map((project) => (
          <div key={project.id} className={`${themeClasses.card} rounded-m3 p-5 active:bg-black/[0.02] dark:active:bg-white/[0.02] transition-colors`}>
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${
                  project.status === 'Completed' ? 'bg-green-400/10 text-green-500' : 'bg-blue-400/10 text-blue-500'
                }`}>
                  {project.status}
                </span>
                <h3 className={`text-lg font-bold ${themeClasses.textPrimary} mt-1`}>{project.name}</h3>
              </div>
              <button className="p-1 text-gray-400"><MoreVertical size={20} /></button>
            </div>
            
            <p className={`text-sm ${themeClasses.textSecondary} line-clamp-2 mb-4`}>
              {project.description}
            </p>

            <div className="space-y-3">
              <div className="flex justify-between items-end text-sm">
                <span className={themeClasses.textSecondary}>Completion</span>
                <span className={`font-bold ${themeClasses.textPrimary}`}>{project.progress}%</span>
              </div>
              <div className="w-full bg-black/5 dark:bg-white/5 h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${project.progress === 100 ? 'bg-green-500' : 'bg-primary'}`}
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>

            <div className="flex justify-between items-center mt-6">
              <div className="flex -space-x-2">
                {project.members.map((m, idx) => (
                  <img 
                    key={idx} 
                    src={`https://picsum.photos/seed/${m}/50`} 
                    className="w-8 h-8 rounded-full border-2 border-surface dark:border-surface-dark shadow-sm" 
                    alt="Member"
                  />
                ))}
              </div>
              <button className="flex items-center gap-1 text-sm font-bold text-primary">
                Details <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-white rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center z-40 active:scale-90 transition-transform">
        <Plus size={28} />
      </button>
    </div>
  );
};

export default ProjectManagerScreen;
