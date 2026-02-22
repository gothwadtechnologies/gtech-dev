
import React from 'react';
import { themeClasses } from '../theme/styles';

const SplashScreen: React.FC = () => {
  return (
    <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-between ${themeClasses.screen} overflow-hidden font-['Roboto']`}>
      {/* Dynamic Background Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-primary/10 rounded-full blur-[80px] animate-pulse"></div>
      <div className="absolute bottom-[-5%] left-[-5%] w-72 h-72 bg-primary/15 rounded-full blur-[100px] animate-pulse delay-1000"></div>
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#888 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}>
      </div>

      <div /> {/* Spacer */}

      <div className="flex flex-col items-center relative z-10 px-8 text-center">
        {/* Professional Logo Assembly */}
        <div className="relative mb-10 group">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150 animate-pulse"></div>
          <div className="w-24 h-24 bg-primary rounded-[28px] flex items-center justify-center shadow-[0_20px_50px_rgba(255,53,53,0.4)] relative transform transition-transform duration-700 hover:scale-105">
            <span className="text-white text-5xl font-black tracking-tighter italic">GT</span>
          </div>
          <div className="absolute -inset-4 border border-primary/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
        </div>

        {/* Brand Typography */}
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-forwards">
          <div className="space-y-1">
            <h1 className={`text-2xl font-bold ${themeClasses.textPrimary} tracking-tight`}>
              Gothwad <span className="text-primary">Technologies</span>
            </h1>
            <div className="h-0.5 w-12 bg-primary/40 mx-auto rounded-full"></div>
          </div>
          
          <div className="space-y-1">
            <p className={`text-[12px] ${themeClasses.textSecondary} font-bold uppercase tracking-[0.25em]`}>
              Welcome to the Hub
            </p>
            <p className={`text-[10px] ${themeClasses.textMuted} font-medium`}>
              Top Tech Company of India
            </p>
          </div>
        </div>
      </div>

      {/* Footer Branding & Loading */}
      <div className="w-full max-w-[240px] flex flex-col items-center gap-8 mb-16 relative z-10">
        <div className="flex flex-col items-center gap-3 w-full">
          <div className="w-full h-1 bg-black/5 dark:bg-white/5 rounded-full overflow-hidden relative shadow-inner">
            <div className="absolute top-0 bottom-0 left-0 bg-primary w-1/3 animate-loading-line"></div>
          </div>
          <span className={`text-[9px] ${themeClasses.textMuted} font-bold uppercase tracking-widest`}>
            Syncing Workspace...
          </span>
        </div>
        
        <div className="text-center opacity-80">
          <p className={`text-[10px] ${themeClasses.textSecondary} font-bold tracking-wide`}>
            MANAGED BY GOTHWAD TECHNOLOGIES &reg;
          </p>
          <p className={`text-[8px] ${themeClasses.textMuted} mt-1 uppercase tracking-tighter`}>
            Enterprise Cloud Infrastructure
          </p>
        </div>
      </div>

      <style>{`
        @keyframes loading-line {
          0% { left: -40%; width: 20%; }
          50% { width: 50%; }
          100% { left: 110%; width: 20%; }
        }
        .animate-loading-line {
          animation: loading-line 2.2s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
