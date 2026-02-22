
import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../App';
import { 
  Moon, 
  Sun, 
  User, 
  Shield, 
  LogOut, 
  ChevronRight,
  Globe,
  Bell
} from 'lucide-react';

const SettingsScreen: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  const settingsGroups = [
    {
      title: 'Preferences',
      items: [
        { 
          label: 'Dark Mode', 
          icon: theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />, 
          action: toggleTheme,
          type: 'toggle',
          value: theme === 'dark'
        },
        { label: 'Language', icon: <Globe size={20} />, type: 'link', value: 'English' },
        { label: 'Notifications', icon: <Bell size={20} />, type: 'link' },
      ]
    },
    {
      title: 'Account',
      items: [
        { label: 'Profile Settings', icon: <User size={20} />, type: 'link' },
        { label: 'Security & Privacy', icon: <Shield size={20} />, type: 'link' },
      ]
    }
  ];

  return (
    <div className="p-5 space-y-6">
      {/* Profile Header */}
      <div className="flex items-center gap-4 bg-surface dark:bg-surface-dark p-5 rounded-m3 shadow-sm border border-black/5 dark:border-white/5 transition-colors">
        <img 
          src={user?.avatar} 
          className="w-16 h-16 rounded-2xl border-2 border-primary/20" 
          alt="User" 
        />
        <div>
          <h2 className="text-xl font-bold text-secondary dark:text-secondary-dark">{user?.name}</h2>
          <p className="text-xs text-gray-500 font-medium">{user?.email}</p>
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest mt-1 block">{user?.role}</span>
        </div>
      </div>

      {/* Settings Options */}
      {settingsGroups.map((group, idx) => (
        <div key={idx} className="space-y-2">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2">{group.title}</h3>
          <div className="bg-surface dark:bg-surface-dark rounded-m3 overflow-hidden border border-black/5 dark:border-white/5 shadow-sm transition-colors">
            {group.items.map((item, i) => (
              <button
                key={i}
                onClick={item.action}
                className="w-full flex items-center justify-between p-4 hover:bg-black/[0.02] dark:hover:bg-white/[0.02] border-b border-black/[0.03] dark:border-white/[0.03] last:border-b-0 text-left transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-background dark:bg-m3-container-dark flex items-center justify-center text-secondary dark:text-secondary-dark">
                    {item.icon}
                  </div>
                  <div>
                    <span className="text-sm font-bold text-secondary dark:text-secondary-dark">{item.label}</span>
                    {item.value && typeof item.value === 'string' && (
                      <p className="text-[10px] text-gray-400">{item.value}</p>
                    )}
                  </div>
                </div>
                
                {item.type === 'toggle' ? (
                  <div className={`w-11 h-6 rounded-full relative transition-colors duration-300 ${item.value ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-700'}`}>
                    <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${item.value ? 'translate-x-5' : 'translate-x-0'}`}></div>
                  </div>
                ) : (
                  <ChevronRight size={18} className="text-gray-400" />
                )}
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* Logout */}
      <button 
        onClick={logout}
        className="w-full flex items-center justify-center gap-3 p-4 bg-primary/10 text-primary rounded-m3 font-bold text-sm active:scale-[0.98] transition-all"
      >
        <LogOut size={20} /> Sign Out
      </button>

      <div className="pt-4 text-center">
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">Gothwad Technologies v2.4.1</p>
      </div>
    </div>
  );
};

export default SettingsScreen;
