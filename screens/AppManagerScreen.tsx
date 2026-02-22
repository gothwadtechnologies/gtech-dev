
import React from 'react';
import { Download, History, Shield, Smartphone, FileUp } from 'lucide-react';

const AppManagerScreen: React.FC = () => {
  const appReleases = [
    { name: 'Gothwad Admin', version: 'v2.4.1', date: '2 hours ago', size: '18.5 MB', type: 'Stable' },
    { name: 'Gothwad Client', version: 'v1.0.8', date: 'Yesterday', size: '12.2 MB', type: 'Beta' },
    { name: 'Gothwad POS', version: 'v3.2.0', date: '3 days ago', size: '24.1 MB', type: 'Dev' },
  ];

  return (
    <div className="p-4 space-y-6">
      <div className="bg-primary/5 rounded-m3 p-6 flex items-center gap-4 border border-primary/10">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg">
          <Smartphone size={32} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-secondary">Release Hub</h2>
          <p className="text-sm text-gray-500">Manage APKs & Test Groups</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button className="bg-surface p-4 rounded-m3-md border border-gray-100 flex flex-col items-center gap-2 shadow-sm active:scale-95 transition-all">
          <div className="p-3 bg-blue-50 text-blue-500 rounded-full"><FileUp size={24} /></div>
          <span className="text-sm font-bold">New Release</span>
        </button>
        <button className="bg-surface p-4 rounded-m3-md border border-gray-100 flex flex-col items-center gap-2 shadow-sm active:scale-95 transition-all">
          <div className="p-3 bg-purple-50 text-purple-500 rounded-full"><History size={24} /></div>
          <span className="text-sm font-bold">History</span>
        </button>
      </div>

      <section className="space-y-4">
        <h3 className="font-bold text-secondary flex items-center gap-2">
          <Shield size={18} className="text-primary" /> Recent Builds
        </h3>
        <div className="space-y-3">
          {appReleases.map((app, idx) => (
            <div key={idx} className="bg-surface p-4 rounded-m3 border border-gray-100 flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                <Smartphone className="text-gray-400" size={24} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <h4 className="font-bold text-secondary">{app.name}</h4>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                    app.type === 'Stable' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {app.type}
                  </span>
                </div>
                <p className="text-xs text-gray-400">{app.version} • {app.size} • {app.date}</p>
              </div>
              <button className="p-2 text-primary hover:bg-primary/5 rounded-full">
                <Download size={20} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AppManagerScreen;
