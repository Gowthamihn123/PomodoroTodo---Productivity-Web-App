import React from 'react';
import { Settings, BarChart3, Timer } from 'lucide-react';
import { useTodo } from '../../contexts/TodoContext';

interface HeaderProps {
  onOpenSettings: () => void;
  onOpenStats: () => void;
}

export function Header({ onOpenSettings, onOpenStats }: HeaderProps) {
  const { state } = useTodo();
  const { tasks, dailyStats, timerStatus } = state;

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
              <Timer className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">PomodoroTodo</h1>
              <p className="text-sm text-gray-600">
                {tasks.length} tasks • {dailyStats.pomodorosCompleted} pomodoros today
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {timerStatus !== 'idle' && (
              <div className="flex items-center space-x-2 bg-red-50 px-3 py-2 rounded-lg">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-red-700">
                  {timerStatus === 'running' ? 'Focus Time' : 
                   timerStatus === 'break' ? 'Break Time' : 'Paused'}
                </span>
              </div>
            )}
            
            <button
              onClick={onOpenStats}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              title="View Statistics"
            >
              <BarChart3 className="w-5 h-5" />
            </button>
            
            <button
              onClick={onOpenSettings}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              title="Settings (Ctrl+S)"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}