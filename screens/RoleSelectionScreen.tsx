
import React from 'react';
import { User, Users, ShieldCheck, Briefcase, ChevronRight } from 'lucide-react';

export type LoginCategory = 'Customer' | 'Employee' | 'Management' | 'Administration';

interface RoleSelectionScreenProps {
  onSelect: (category: LoginCategory) => void;
}

const RoleSelectionScreen: React.FC<RoleSelectionScreenProps> = ({ onSelect }) => {
  const roles = [
    {
      id: 'Customer',
      title: 'User / Customer',
      desc: 'Project tracking & client support',
      icon: <User size={22} className="text-blue-500 dark:text-blue-400" />,
      bg: 'bg-blue-400/10'
    },
    {
      id: 'Employee',
      title: 'Employees',
      desc: 'Workspaces & developer tools',
      icon: <Users size={22} className="text-orange-500 dark:text-orange-400" />,
      bg: 'bg-orange-400/10'
    },
    {
      id: 'Management',
      title: 'Management',
      desc: 'Operations & team oversight',
      icon: <Briefcase size={22} className="text-purple-500 dark:text-purple-400" />,
      bg: 'bg-purple-400/10'
    },
    {
      id: 'Administration',
      title: 'Administration',
      desc: 'System control & infrastructure',
      icon: <ShieldCheck size={22} className="text-primary" />,
      bg: 'bg-primary/10'
    }
  ];

  return (
    <div className="flex flex-col h-full bg-background dark:bg-background-dark px-6 py-12 transition-colors duration-300">
      <div className="mb-10 text-center">
        <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-lg mb-5 mx-auto">
          <span className="text-white text-2xl font-bold">GT</span>
        </div>
        <h1 className="text-xl font-bold text-secondary dark:text-secondary-dark">Choose Portal</h1>
        <p className="text-sm text-gray-500 mt-1">Select your role to continue</p>
      </div>

      <div className="flex-1 space-y-3">
        {roles.map((role) => (
          <button
            key={role.id}
            onClick={() => onSelect(role.id as LoginCategory)}
            className="w-full flex items-center gap-4 p-4 rounded-m3-md border border-black/5 dark:border-white/5 bg-surface dark:bg-surface-dark active:bg-black/[0.03] dark:active:bg-white/[0.03] active:scale-[0.98] transition-all text-left shadow-sm"
          >
            <div className={`w-12 h-12 rounded-2xl ${role.bg} flex items-center justify-center flex-shrink-0`}>
              {role.icon}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-secondary dark:text-secondary-dark text-base">{role.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">{role.desc}</p>
            </div>
            <ChevronRight size={18} className="text-gray-400 dark:text-gray-600" />
          </button>
        ))}
      </div>

      <div className="mt-8 text-center">
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
          Secure enterprise access
        </p>
      </div>
    </div>
  );
};

export default RoleSelectionScreen;
