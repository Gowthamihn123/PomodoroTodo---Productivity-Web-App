import React from 'react';
import { X, Play, Pause, RotateCcw, Plus, Minus } from 'lucide-react';
import { useTodo } from '../../contexts/TodoContext';
import { useTimer } from '../../hooks/useTimer';
import { TomatoTimer } from './TomatoTimer';

interface TimerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TimerModal({ isOpen, onClose }: TimerModalProps) {
  const { state, dispatch } = useTodo();
  const { formatTime } = useTimer();
  const { timerStatus, timeRemaining, currentTask, currentSession, settings } = state;

  if (!isOpen || !currentTask) return null;

  const handlePlayPause = () => {
    if (timerStatus === 'running') {
      dispatch({ type: 'UPDATE_TIMER', payload: { status: 'paused', timeRemaining } });
    } else if (timerStatus === 'paused') {
      dispatch({ type: 'UPDATE_TIMER', payload: { status: 'running', timeRemaining } });
    }
  };

  const handleReset = () => {
    dispatch({ type: 'RESET_TIMER' });
    onClose();
  };

  const adjustDuration = (delta: number) => {
    if (timerStatus === 'idle') return;
    const newTime = Math.max(60, timeRemaining + (delta * 60));
    dispatch({ type: 'UPDATE_TIMER', payload: { status: timerStatus, timeRemaining: newTime } });
  };

  const progress = currentSession ? 
    ((currentSession.duration * 60 - timeRemaining) / (currentSession.duration * 60)) * 100 : 0;

  const isBreakTime = timerStatus === 'break';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 transform transition-all">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            {isBreakTime ? '☕ Break Time' : '🍅 Focus Time'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="text-center mb-8">
          <h3 className="text-lg text-gray-700 mb-4">{currentTask.text}</h3>
          
          <div className="relative mb-6">
            <TomatoTimer 
              progress={progress} 
              isBreakTime={isBreakTime}
              size={200}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900 mb-1">
                  {formatTime(timeRemaining)}
                </div>
                <div className="text-sm text-gray-600">
                  {isBreakTime ? 'Break time' : 'Focus time'}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-4 mb-6">
            <button
              onClick={() => adjustDuration(-1)}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              disabled={timeRemaining <= 60}
            >
              <Minus className="w-5 h-5" />
            </button>

            <div className="flex space-x-2">
              <button
                onClick={handlePlayPause}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 shadow-md hover:shadow-lg ${
                  isBreakTime 
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-red-500 hover:bg-red-600 text-white'
                }`}
              >
                {timerStatus === 'running' ? (
                  <>
                    <Pause className="w-5 h-5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    <span>Start</span>
                  </>
                )}
              </button>

              <button
                onClick={handleReset}
                className="px-6 py-3 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-xl font-medium transition-colors flex items-center space-x-2"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Reset</span>
              </button>
            </div>

            <button
              onClick={() => adjustDuration(1)}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">
              Session {currentTask.pomodorosCompleted + 1}
            </p>
            <div className="flex justify-center space-x-1">
              {[...Array(Math.max(4, currentTask.pomodorosCompleted + 1))].map((_, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full ${
                    i < currentTask.pomodorosCompleted
                      ? 'bg-red-500'
                      : i === currentTask.pomodorosCompleted && timerStatus !== 'idle'
                      ? 'bg-red-300 animate-pulse'
                      : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-gray-500">
          <p>Press <kbd className="px-1 py-0.5 bg-gray-100 rounded">Space</kbd> to play/pause</p>
          <p>Press <kbd className="px-1 py-0.5 bg-gray-100 rounded">Esc</kbd> to close</p>
        </div>
      </div>
    </div>
  );
}