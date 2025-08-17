import React, { useState, useEffect } from 'react';
import { TodoProvider } from './contexts/TodoContext';
import { Header } from './components/Layout/Header';
import { TodoList } from './components/TodoList/TodoList';
import { TimerModal } from './components/PomodoroTimer/TimerModal';
import { SettingsModal } from './components/Settings/SettingsModal';
import { StatsModal } from './components/Dashboard/StatsModal';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useTimer } from './hooks/useTimer';
import { useTodo } from './contexts/TodoContext';

function AppContent() {
  const [showTimer, setShowTimer] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const { state } = useTodo();

  useKeyboardShortcuts();
  useTimer();

  // Show timer when a pomodoro starts
  useEffect(() => {
    if (state.timerStatus !== 'idle' && state.currentTask) {
      setShowTimer(true);
    }
  }, [state.timerStatus, state.currentTask]);

  // Listen for settings shortcut
  useEffect(() => {
    const handleOpenSettings = () => setShowSettings(true);
    document.addEventListener('open-settings', handleOpenSettings);
    return () => document.removeEventListener('open-settings', handleOpenSettings);
  }, []);

  // Request notification permission
  useEffect(() => {
    if (state.settings.notificationsEnabled && 'Notification' in window) {
      Notification.requestPermission();
    }
  }, [state.settings.notificationsEnabled]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header 
        onOpenSettings={() => setShowSettings(true)}
        onOpenStats={() => setShowStats(true)}
      />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <TodoList />
          </div>
          
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Progress</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Tasks Completed</span>
                  <span className="font-semibold text-gray-900">{state.dailyStats.tasksCompleted}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Pomodoros</span>
                  <span className="font-semibold text-gray-900">{state.dailyStats.pomodorosCompleted}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Focus Time</span>
                  <span className="font-semibold text-gray-900">{Math.round(state.dailyStats.focusTime)}m</span>
                </div>
                
                <button
                  onClick={() => setShowStats(true)}
                  className="w-full mt-4 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                >
                  View Detailed Stats →
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Tips</h3>
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-start space-x-2">
                  <span className="text-red-500">🍅</span>
                  <span>Click the tomato icon to start a focus session</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span>⌨️</span>
                  <span>Use <kbd className="px-1 py-0.5 bg-gray-100 rounded text-xs">Space</kbd> to pause/play timer</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span>✅</span>
                  <span>Check off tasks when completed</span>
                </div>
                <div className="flex items-start space-x-2">
                  <span>📊</span>
                  <span>Track your progress in the stats panel</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <TimerModal 
        isOpen={showTimer} 
        onClose={() => setShowTimer(false)} 
      />
      
      <SettingsModal 
        isOpen={showSettings} 
        onClose={() => setShowSettings(false)} 
      />
      
      <StatsModal 
        isOpen={showStats} 
        onClose={() => setShowStats(false)} 
      />
    </div>
  );
}

function App() {
  return (
    <TodoProvider>
      <AppContent />
    </TodoProvider>
  );
}

export default App;