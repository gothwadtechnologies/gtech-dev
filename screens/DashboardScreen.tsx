
import React from 'react';
import { useAuth } from '../App';
import { UserRole } from '../types';
import { 
  TrendingUp, 
  Package, 
  Globe, 
  Users, 
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

const DashboardScreen: React.FC = () => {
  const { user } = useAuth();
  
  const stats = [
    { label: 'Projects', value: '12', icon: <Package size={20} />, color: 'bg-blue-400/10 text-blue-500 dark:text-blue-400' },
    { label: 'Websites', value: '8', icon: <Globe size={20} />, color: 'bg-green-400/10 text-green-500 dark:text-green-400' },
    { label: 'Teams', value: '4', icon: <Users size={20} />, color: 'bg-purple-400/10 text-purple-500 dark:text-purple-400' },
    { label: 'Tasks', value: '24', icon: <CheckCircle2 size={20} />, color: 'bg-orange-400/10 text-orange-500 dark:text-orange-400' },
  ];

  const earnings = {
    amount: '$14,250',
    growth: '+12.5%',
  };

  return (
    <div className="p-5 space-y-6 min-h-full transition-colors duration-300">
      <section>
        <p className="text-[11px] font-bold text-primary uppercase tracking-wider">Workspace</p>
        <h2 className="text-xl font-bold text-secondary dark:text-secondary-dark transition-colors">Hello, {user?.name}</h2>
      </section>

      {user?.role === UserRole.FOUNDER && (
        <div className="bg-surface dark:bg-surface-dark border border-black/5 dark:border-white/5 p-5 rounded-m3 shadow-xl relative overflow-hidden transition-colors">
          <div className="relative z-10 flex justify-between items-center">
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Monthly Revenue</p>
              <div className="text-2xl font-bold text-secondary dark:text-secondary-dark">{earnings.amount}</div>
              <div className="flex items-center gap-1.5 text-[11px] mt-2">
                <span className="text-primary font-bold">{earnings.growth}</span>
                <span className="text-gray-400">vs last month</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
              <TrendingUp size={24} className="text-primary" />
            </div>
          </div>
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat, i) => (
          <div key={i} className="bg-surface dark:bg-surface-dark p-4 rounded-m3-md border border-black/5 dark:border-white/5 flex flex-col gap-3 shadow-sm active:bg-black/[0.02] dark:active:bg-white/[0.02] transition-colors">
            <div className={`p-2 rounded-xl w-fit ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <div className="text-xl font-bold text-secondary dark:text-secondary-dark leading-none mb-1">{stat.value}</div>
              <div className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-bold text-secondary dark:text-secondary-dark">Recent Activity</h3>
          <button className="text-primary text-xs font-bold">See All</button>
        </div>
        
        <div className="space-y-2">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center gap-3 bg-surface dark:bg-surface-dark p-3 rounded-m3-sm border border-black/5 dark:border-white/5 active:bg-black/[0.02] dark:active:bg-white/[0.02] transition-colors shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-background dark:bg-background-dark flex items-center justify-center overflow-hidden border border-black/5 dark:border-white/5">
                <img src={`https://picsum.photos/seed/${item + 10}/100`} alt="" className="w-full h-full object-cover opacity-80" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-secondary dark:text-secondary-dark truncate">APK Release: v2.4.1</p>
                <p className="text-[10px] text-gray-400">Delivery App • 2h ago</p>
              </div>
              <ChevronRight size={16} className="text-gray-400" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default DashboardScreen;
