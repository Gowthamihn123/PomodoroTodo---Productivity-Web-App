export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
  completedAt?: Date;
  pomodorosCompleted: number;
}

export interface PomodoroSession {
  id: string;
  taskId: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // in minutes
  type: 'work' | 'break';
  completed: boolean;
}

export interface AppSettings {
  workDuration: number; // in minutes
  breakDuration: number;
  longBreakDuration: number;
  autoStartBreak: boolean;
  theme: 'tomato' | 'mint' | 'midnight';
  soundEnabled: boolean;
  notificationsEnabled: boolean;
}

export interface DailyStats {
  date: string;
  tasksCompleted: number;
  pomodorosCompleted: number;
  focusTime: number; // in minutes
}

export type TimerStatus = 'idle' | 'running' | 'paused' | 'break';