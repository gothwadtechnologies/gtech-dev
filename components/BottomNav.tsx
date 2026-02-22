
import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Layers, Smartphone, MessageSquare, Settings } from 'lucide-react';

const BottomNav: React.FC = () => {
  const navItems = [
    { to: '/', icon: <LayoutDashboard size={24} />, label: 'Home' },
    { to: '/projects', icon: <Layers size={24} />, label: 'Projects' },
    { to: '/chat', icon: <MessageSquare size={24} />, label: 'Chat' },
    { to: '/apps', icon: <Smartphone size={24} />, label: 'Apps' },
    { to: '/settings', icon: <Settings size={24} />, label: 'Settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-surface dark:bg-surface-dark border-t border-black/5 dark:border-white/5 flex justify-around items-center h-20 px-2 pb-2 z-50 shadow-[0_-8px_24px_rgba(0,0,0,0.05)] dark:shadow-[0_-8px_24px_rgba(0,0,0,0.5)] transition-colors duration-300">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) => `
            flex flex-col items-center justify-center flex-1 transition-all duration-200
            ${isActive ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}
          `}
        >
          {({ isActive }) => (
            <>
              <div className={`
                p-1 px-5 rounded-full mb-1 transition-all duration-300
                ${isActive ? 'bg-primary/10 scale-110' : 'bg-transparent'}
              `}>
                {item.icon}
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-tight transition-colors ${isActive ? 'text-secondary dark:text-secondary-dark' : 'text-gray-400 dark:text-gray-600'}`}>
                {item.label}
              </span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;
