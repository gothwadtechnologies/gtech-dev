
import React from 'react';
import { Globe, Lock, Server, Activity, ArrowUpRight } from 'lucide-react';

const WebsiteManagerScreen: React.FC = () => {
  const sites = [
    { url: 'gothwad.tech', status: 'Online', uptime: '99.9%', hosting: 'DigitalOcean', ssl: true },
    { url: 'client-dash.com', status: 'Online', uptime: '99.8%', hosting: 'AWS', ssl: true },
    { url: 'staging.test.site', status: 'Offline', uptime: '84.2%', hosting: 'Hetzner', ssl: false },
  ];

  return (
    <div className="p-4 space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-secondary">Web Infrastructure</h2>
        <p className="text-sm text-gray-500">Monitoring 12 domains globally</p>
      </header>

      <div className="bg-secondary text-white rounded-m3 p-6 flex justify-around">
        <div className="text-center">
          <div className="text-2xl font-bold">11</div>
          <div className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">UP</div>
        </div>
        <div className="w-px bg-gray-800 h-10 my-auto"></div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">1</div>
          <div className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">DOWN</div>
        </div>
        <div className="w-px bg-gray-800 h-10 my-auto"></div>
        <div className="text-center">
          <div className="text-2xl font-bold">100%</div>
          <div className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">SSL</div>
        </div>
      </div>

      <div className="space-y-4">
        {sites.map((site, i) => (
          <div key={i} className="bg-surface border border-gray-100 rounded-m3 p-4 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${site.status === 'Online' ? 'bg-green-50' : 'bg-red-50'}`}>
                    <Globe size={20} className={site.status === 'Online' ? 'text-green-600' : 'text-red-600'} />
                </div>
                <div>
                  <h4 className="font-bold text-secondary">{site.url}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    {site.ssl ? <Lock size={10} className="text-green-500" /> : <Lock size={10} className="text-red-500" />}
                    <span className="text-[10px] text-gray-400 font-medium">SSL {site.ssl ? 'Active' : 'Expired'}</span>
                  </div>
                </div>
              </div>
              <button className="text-primary"><ArrowUpRight size={20} /></button>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-gray-50">
              <div className="flex items-center gap-2">
                <Server size={14} className="text-gray-400" />
                <span className="text-xs text-gray-500">{site.hosting}</span>
              </div>
              <div className="flex items-center gap-2 justify-end">
                <Activity size={14} className="text-gray-400" />
                <span className="text-xs font-bold text-secondary">{site.uptime} Uptime</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WebsiteManagerScreen;
