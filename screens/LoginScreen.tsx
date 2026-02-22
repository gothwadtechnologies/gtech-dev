
import React, { useState } from 'react';
import { useAuth } from '../App';
import { UserRole } from '../types';
import { ArrowLeft, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { LoginCategory } from './RoleSelectionScreen';
import { themeClasses } from '../theme/styles';
import { signInWithGoogle } from '../services/firebase';

interface LoginScreenProps {
  category: LoginCategory;
  onBack: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ category, onBack }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleManualLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    
    // Simulate a brief delay for realism
    setTimeout(() => {
      let targetRole = UserRole.DEVELOPER;
      if (category === 'Customer') targetRole = UserRole.CLIENT;
      if (category === 'Management') targetRole = UserRole.ADMIN;
      if (category === 'Administration') targetRole = UserRole.FOUNDER;
      
      login(email || `${category.toLowerCase()}@gothwad.tech`, targetRole);
      setIsLoggingIn(false);
    }, 800);
  };

  const handleGoogleLogin = async () => {
    try {
      setIsLoggingIn(true);
      const user = await signInWithGoogle();
      if (user) {
        let targetRole = UserRole.DEVELOPER;
        if (category === 'Customer') targetRole = UserRole.CLIENT;
        if (category === 'Management') targetRole = UserRole.ADMIN;
        if (category === 'Administration') targetRole = UserRole.FOUNDER;
        
        login(user.email || '', targetRole, user.displayName || '', user.photoURL || '');
      }
    } catch (err) {
      console.error("Login failed:", err);
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className={`flex flex-col h-full ${themeClasses.screen} px-7 py-10 transition-colors duration-300`}>
      <button 
        onClick={onBack}
        className="mb-8 p-2 -ml-2 w-10 h-10 rounded-full hover:bg-black/5 dark:hover:bg-white/5 flex items-center justify-center transition-colors"
      >
        <ArrowLeft size={24} className={themeClasses.textPrimary} />
      </button>

      <div className="mb-8 text-center">
        <span className="text-[11px] font-bold text-primary uppercase tracking-[0.15em] mb-1 block">
          {category} Access
        </span>
        <h1 className={`text-2xl font-bold ${themeClasses.textPrimary}`}>Sign In</h1>
        <p className={`text-sm ${themeClasses.textSecondary} mt-1`}>Choose your authentication method</p>
      </div>

      <div className="space-y-4">
        {/* Google Sign In - Android M3 Style */}
        <button 
          onClick={handleGoogleLogin}
          disabled={isLoggingIn}
          className="w-full flex items-center justify-center gap-3 py-3.5 px-4 rounded-xl border border-gray-200 dark:border-white/10 bg-surface dark:bg-surface-dark font-medium text-secondary dark:text-secondary-dark active:scale-[0.98] transition-all disabled:opacity-50"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
          <span>Sign in with Google</span>
        </button>

        <div className="flex items-center gap-4 py-4">
          <div className="flex-1 h-px bg-black/5 dark:bg-white/5"></div>
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">or</span>
          <div className="flex-1 h-px bg-black/5 dark:bg-white/5"></div>
        </div>

        <form onSubmit={handleManualLogin} className="space-y-4">
          <div className="space-y-1 text-left">
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                <Mail size={18} />
              </div>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full pl-11 pr-4 py-4 rounded-xl ${themeClasses.input}`}
                placeholder="Email address"
              />
            </div>
          </div>

          <div className="space-y-1 text-left">
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                <Lock size={18} />
              </div>
              <input 
                type={showPassword ? "text" : "password"} 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full pl-11 pr-12 py-4 rounded-xl ${themeClasses.input}`}
                placeholder="Password"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          
          <button 
            type="submit"
            disabled={isLoggingIn}
            className="w-full bg-primary text-white py-4 rounded-full font-bold shadow-lg shadow-primary/20 active:scale-[0.97] disabled:opacity-50 transition-all mt-2 text-sm"
          >
            {isLoggingIn ? "Authenticating..." : "Sign In"}
          </button>
        </form>
      </div>

      <div className="mt-auto pt-10 text-center">
        <p className={`text-[10px] ${themeClasses.textMuted} font-bold uppercase tracking-widest`}>
          Enterprise Authentication System
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;
