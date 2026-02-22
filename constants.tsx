
import React from 'react';
import { 
  Home, 
  Layers, 
  Smartphone, 
  Globe, 
  Users, 
  MessageSquare, 
  CheckCircle2, 
  Settings 
} from 'lucide-react';

export const COLORS = {
  primary: '#ff3535',
  secondary: '#000000',
  white: '#ffffff',
  gray: '#f3f4f6',
};

export const NAVIGATION_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <Home size={24} /> },
  { id: 'projects', label: 'Projects', icon: <Layers size={24} /> },
  { id: 'apps', label: 'Apps', icon: <Smartphone size={24} /> },
  { id: 'web', label: 'Websites', icon: <Globe size={24} /> },
  { id: 'chat', label: 'Chat', icon: <MessageSquare size={24} /> },
];

export const TEAM_NAV = [
    { id: 'teams', label: 'Teams', icon: <Users size={24} /> },
    { id: 'tasks', label: 'Tasks', icon: <CheckCircle2 size={24} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={24} /> }
];
