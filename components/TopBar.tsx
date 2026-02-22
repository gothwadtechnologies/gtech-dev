
import React from 'react';
import { Menu, Bell, Search } from 'lucide-react';
import { useAuth } from '../App';

interface TopBarProps {
  title: string;
}

const TopBar: React.FC<TopBarProps> = ({ title }) => {
  const { user } = useAuth();

  return (
    <header className="flex items-center justify-between px-4 h-16 bg-surface dark:bg-surface-dark border-b border-black/5 dark:border-white/5 sticky top-0 z-50 transition-colors duration-300">
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-secondary dark:text-secondary-dark transition-colors">
          <Menu size={24} />
        </button>
        <h1 className="text-lg font-bold text-secondary dark:text-secondary-dark truncate">{title}</h1>
      </div>
      <div className="flex items-center gap-1">
        <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-secondary dark:text-secondary-dark">
          <Search size={22} />
        </button>
        <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 relative text-secondary dark:text-secondary-dark">
          <Bell size={22} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-surface dark:border-surface-dark"></span>
        </button>
        <img 
          src={user?.avatar || 'https://picsum.photos/seed/profile/100'} 
          alt="Avatar" 
          className="w-8 h-8 rounded-full border border-black/10 dark:border-white/10 ml-2 shadow-sm"
        />
      </div>
    </header>
  );
};

export default TopBar;
