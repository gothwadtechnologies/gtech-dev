
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { User, UserRole } from './types';
import { ThemeProvider } from './context/ThemeContext';
import RoleSelectionScreen, { LoginCategory } from './screens/RoleSelectionScreen';
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';
import ProjectManagerScreen from './screens/ProjectManagerScreen';
import AppManagerScreen from './screens/AppManagerScreen';
import WebsiteManagerScreen from './screens/WebsiteManagerScreen';
import TeamManagerScreen from './screens/TeamManagerScreen';
import ChatScreen from './screens/ChatScreen';
import TaskManagerScreen from './screens/TaskManagerScreen';
import SettingsScreen from './screens/SettingsScreen';
import BottomNav from './components/BottomNav';
import TopBar from './components/TopBar';
import SplashScreen from './components/SplashScreen';
import { themeClasses } from './theme/styles';
import { auth, logoutUser } from './services/firebase';
import { onAuthStateChanged } from 'firebase/auth';

// Context for User Authentication
interface AuthContextType {
  user: User | null;
  login: (email: string, role: UserRole, displayName?: string, photoURL?: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

const AppContent: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<LoginCategory | null>(null);

  useEffect(() => {
    // Sync with Firebase Auth
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        // Map Firebase user to our internal User type
        // Defaulting role for existing users; in a real app this would come from Firestore
        setUser({
          id: fbUser.uid,
          name: fbUser.displayName || fbUser.email?.split('@')[0] || 'User',
          email: fbUser.email || '',
          role: UserRole.DEVELOPER, // Default fallback
          avatar: fbUser.photoURL || `https://picsum.photos/seed/${fbUser.uid}/200`
        });
      } else {
        setUser(null);
      }
      
      // Delay to show splash
      setTimeout(() => {
        setIsLoading(false);
      }, 2000);
    });

    return () => unsubscribe();
  }, []);

  const login = (email: string, role: UserRole, displayName?: string, photoURL?: string) => {
    // This is used for manual/category-based login mapping
    setUser({
      id: Math.random().toString(36).substr(2, 9),
      name: displayName || email.split('@')[0],
      email: email,
      role: role,
      avatar: photoURL || 'https://picsum.photos/seed/user/200'
    });
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
    setSelectedCategory(null);
  };

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <Router>
        <div className={`relative h-screen w-screen overflow-hidden flex flex-col max-w-md mx-auto shadow-2xl border-x border-black/5 dark:border-white/5 ${themeClasses.screen}`}>
          <AppRoutes 
            selectedCategory={selectedCategory} 
            setSelectedCategory={setSelectedCategory} 
          />
        </div>
      </Router>
    </AuthContext.Provider>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

interface AppRoutesProps {
  selectedCategory: LoginCategory | null;
  setSelectedCategory: (cat: LoginCategory | null) => void;
}

const AppRoutes: React.FC<AppRoutesProps> = ({ selectedCategory, setSelectedCategory }) => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    if (!selectedCategory) {
      return <RoleSelectionScreen onSelect={setSelectedCategory} />;
    }
    return <LoginScreen category={selectedCategory} onBack={() => setSelectedCategory(null)} />;
  }

  return (
    <div className="flex flex-col h-full w-full">
      <TopBar title={getPageTitle(location.pathname)} />
      <main className={`flex-1 overflow-y-auto no-scrollbar pb-20 ${themeClasses.screen}`}>
        <Routes>
          <Route path="/" element={<DashboardScreen />} />
          <Route path="/projects" element={<ProjectManagerScreen />} />
          <Route path="/apps" element={<AppManagerScreen />} />
          <Route path="/web" element={<WebsiteManagerScreen />} />
          <Route path="/teams" element={<TeamManagerScreen />} />
          <Route path="/chat" element={<ChatScreen />} />
          <Route path="/tasks" element={<TaskManagerScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  );
};

const getPageTitle = (path: string) => {
  switch (path) {
    case '/': return 'Dashboard';
    case '/projects': return 'Project Manager';
    case '/apps': return 'App Releases';
    case '/web': return 'Web Infrastructure';
    case '/teams': return 'Team Management';
    case '/chat': return 'Gothwad Chat';
    case '/tasks': return 'Task Board';
    case '/settings': return 'Settings';
    default: return 'Gothwad Tech';
  }
};

export default App;
