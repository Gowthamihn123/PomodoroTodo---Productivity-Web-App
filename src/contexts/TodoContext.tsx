import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Task, PomodoroSession, AppSettings, DailyStats, TimerStatus } from '../types';
import { generateId, loadFromStorage, saveToStorage } from '../utils/helpers';

interface TodoState {
  tasks: Task[];
  completedTasks: Task[];
  currentTask: Task | null;
  sessions: PomodoroSession[];
  settings: AppSettings;
  dailyStats: DailyStats;
  timerStatus: TimerStatus;
  currentSession: PomodoroSession | null;
  timeRemaining: number;
}

type TodoAction =
  | { type: 'ADD_TASK'; payload: string }
  | { type: 'UPDATE_TASK'; payload: { id: string; text: string } }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'COMPLETE_TASK'; payload: string }
  | { type: 'REORDER_TASKS'; payload: Task[] }
  | { type: 'START_POMODORO'; payload: string }
  | { type: 'UPDATE_TIMER'; payload: { status: TimerStatus; timeRemaining: number } }
  | { type: 'COMPLETE_SESSION'; payload: PomodoroSession }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<AppSettings> }
  | { type: 'RESET_TIMER' }
  | { type: 'LOAD_STATE'; payload: Partial<TodoState> };

const defaultSettings: AppSettings = {
  workDuration: 25,
  breakDuration: 5,
  longBreakDuration: 15,
  autoStartBreak: true,
  theme: 'tomato',
  soundEnabled: true,
  notificationsEnabled: true,
};

const defaultState: TodoState = {
  tasks: [],
  completedTasks: [],
  currentTask: null,
  sessions: [],
  settings: defaultSettings,
  dailyStats: {
    date: new Date().toDateString(),
    tasksCompleted: 0,
    pomodorosCompleted: 0,
    focusTime: 0,
  },
  timerStatus: 'idle',
  currentSession: null,
  timeRemaining: 0,
};

function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'ADD_TASK':
      const newTask: Task = {
        id: generateId(),
        text: action.payload,
        completed: false,
        createdAt: new Date(),
        pomodorosCompleted: 0,
      };
      return { ...state, tasks: [...state.tasks, newTask] };

    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? { ...task, text: action.payload.text } : task
        ),
      };

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
        completedTasks: state.completedTasks.filter((task) => task.id !== action.payload),
      };

    case 'COMPLETE_TASK':
      const taskToComplete = state.tasks.find((task) => task.id === action.payload);
      if (!taskToComplete) return state;

      const completedTask = { ...taskToComplete, completed: true, completedAt: new Date() };
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
        completedTasks: [...state.completedTasks, completedTask],
        dailyStats: {
          ...state.dailyStats,
          tasksCompleted: state.dailyStats.tasksCompleted + 1,
        },
      };

    case 'REORDER_TASKS':
      return { ...state, tasks: action.payload };

    case 'START_POMODORO':
      const task = state.tasks.find((t) => t.id === action.payload);
      if (!task) return state;

      const newSession: PomodoroSession = {
        id: generateId(),
        taskId: task.id,
        startTime: new Date(),
        duration: state.settings.workDuration,
        type: 'work',
        completed: false,
      };

      return {
        ...state,
        currentTask: task,
        currentSession: newSession,
        timerStatus: 'running',
        timeRemaining: state.settings.workDuration * 60,
      };

    case 'UPDATE_TIMER':
      return {
        ...state,
        timerStatus: action.payload.status,
        timeRemaining: action.payload.timeRemaining,
      };

    case 'COMPLETE_SESSION':
      const session = action.payload;
      const updatedTasks = state.tasks.map((task) =>
        task.id === session.taskId
          ? { ...task, pomodorosCompleted: task.pomodorosCompleted + 1 }
          : task
      );

      return {
        ...state,
        tasks: updatedTasks,
        sessions: [...state.sessions, { ...session, completed: true, endTime: new Date() }],
        dailyStats: {
          ...state.dailyStats,
          pomodorosCompleted: state.dailyStats.pomodorosCompleted + 1,
          focusTime: state.dailyStats.focusTime + session.duration,
        },
      };

    case 'UPDATE_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.payload } };

    case 'RESET_TIMER':
      return {
        ...state,
        timerStatus: 'idle',
        currentTask: null,
        currentSession: null,
        timeRemaining: 0,
      };

    case 'LOAD_STATE':
      return { ...state, ...action.payload };

    default:
      return state;
  }
}

const TodoContext = createContext<{
  state: TodoState;
  dispatch: React.Dispatch<TodoAction>;
} | null>(null);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(todoReducer, defaultState);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = loadFromStorage();
    if (savedState) {
      dispatch({ type: 'LOAD_STATE', payload: savedState });
    }
  }, []);

  // Save state to localStorage on changes
  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  return (
    <TodoContext.Provider value={{ state, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodo() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodo must be used within a TodoProvider');
  }
  return context;
}