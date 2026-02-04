export interface User {
  name: string;
  avatarUrl: string;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  progress: number;
  status: 'active' | 'completed' | 'not-started';
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  trend?: string;
  trendDirection?: 'up' | 'down';
  icon: string;
  colorClass: string;
  bgClass: string;
}

export interface Doctor {
  name: string;
  title: string;
  avatarUrl: string;
}

export interface Session {
  id: string;
  doctor: Doctor;
  date: string;
  type: 'video' | 'in-person';
}
