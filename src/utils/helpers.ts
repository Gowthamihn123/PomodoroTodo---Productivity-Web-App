import { TodoState } from '../contexts/TodoContext';

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function loadFromStorage(): Partial<TodoState> | null {
  try {
    const saved = localStorage.getItem('pomodoro-todo-state');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Convert date strings back to Date objects
      if (parsed.tasks) {
        parsed.tasks = parsed.tasks.map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt),
          completedAt: task.completedAt ? new Date(task.completedAt) : undefined,
        }));
      }
      if (parsed.completedTasks) {
        parsed.completedTasks = parsed.completedTasks.map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt),
          completedAt: task.completedAt ? new Date(task.completedAt) : undefined,
        }));
      }
      if (parsed.sessions) {
        parsed.sessions = parsed.sessions.map((session: any) => ({
          ...session,
          startTime: new Date(session.startTime),
          endTime: session.endTime ? new Date(session.endTime) : undefined,
        }));
      }
      return parsed;
    }
  } catch (error) {
    console.error('Error loading from localStorage:', error);
  }
  return null;
}

export function saveToStorage(state: TodoState): void {
  try {
    // Only save persistent data, not UI state like timer status
    const toSave = {
      tasks: state.tasks,
      completedTasks: state.completedTasks,
      sessions: state.sessions,
      settings: state.settings,
      dailyStats: state.dailyStats,
    };
    localStorage.setItem('pomodoro-todo-state', JSON.stringify(toSave));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
}

export function getThemeColors(theme: string) {
  switch (theme) {
    case 'tomato':
      return {
        primary: 'bg-red-500',
        primaryHover: 'hover:bg-red-600',
        secondary: 'bg-orange-100',
        accent: 'bg-red-100',
        text: 'text-red-900',
        border: 'border-red-200',
      };
    case 'mint':
      return {
        primary: 'bg-green-500',
        primaryHover: 'hover:bg-green-600',
        secondary: 'bg-green-100',
        accent: 'bg-green-50',
        text: 'text-green-900',
        border: 'border-green-200',
      };
    case 'midnight':
      return {
        primary: 'bg-slate-700',
        primaryHover: 'hover:bg-slate-800',
        secondary: 'bg-slate-100',
        accent: 'bg-slate-50',
        text: 'text-slate-900',
        border: 'border-slate-200',
      };
    default:
      return getThemeColors('tomato');
  }
}