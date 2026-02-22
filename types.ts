
export enum UserRole {
  FOUNDER = 'Founder',
  ADMIN = 'Admin',
  DEVELOPER = 'Developer',
  TESTER = 'Tester',
  CLIENT = 'Client'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'In Progress' | 'Completed' | 'Maintenance' | 'Paused';
  deadline: string;
  members: string[];
  progress: number;
}

export interface AppVersion {
  id: string;
  name: string;
  versionCode: string;
  apkUrl: string;
  notes: string;
  date: string;
}

export interface Website {
  id: string;
  domain: string;
  hosting: string;
  sslStatus: boolean;
  uptime: number;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
  attachment?: {
    type: 'image' | 'doc';
    url: string;
    name: string;
  };
}

export interface Team {
  id: string;
  name: string;
  members: string[];
  leaderId: string;
}

export interface Task {
  id: string;
  title: string;
  assignedTo: string;
  priority: 'Low' | 'Medium' | 'High';
  deadline: string;
  completed: boolean;
}
