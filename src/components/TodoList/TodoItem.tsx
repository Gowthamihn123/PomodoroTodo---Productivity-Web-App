import React, { useState } from 'react';
import { Check, X, Edit2, Timer, GripVertical } from 'lucide-react';
import { Task } from '../../types';
import clsx from 'clsx';

interface TodoItemProps {
  task: Task;
  onUpdate: (id: string, text: string) => void;
  onDelete: (id: string) => void;
  onComplete: (id: string) => void;
  onStartPomodoro: (taskId: string) => void;
}

export function TodoItem({ task, onUpdate, onDelete, onComplete, onStartPomodoro }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleSave = () => {
    if (editText.trim() && editText !== task.text) {
      onUpdate(task.id, editText.trim());
    } else {
      setEditText(task.text);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(task.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className={clsx(
      'group flex items-center space-x-3 p-4 bg-white border border-gray-200 rounded-xl',
      'hover:shadow-md hover:border-gray-300 transition-all duration-200',
      'transform hover:-translate-y-0.5'
    )}>
      <div className="cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity">
        <GripVertical className="w-4 h-4 text-gray-400" />
      </div>

      <button
        onClick={() => onComplete(task.id)}
        className={clsx(
          'w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200',
          'hover:scale-110 active:scale-95',
          'border-gray-300 hover:border-green-400 hover:bg-green-50'
        )}
      >
        <Check className="w-4 h-4 text-green-600 opacity-0 group-hover:opacity-100 transition-opacity" />
      </button>

      {isEditing ? (
        <div className="flex-1 flex items-center space-x-2">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            autoFocus
          />
          <button
            onClick={handleSave}
            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
          >
            <Check className="w-4 h-4" />
          </button>
          <button
            onClick={handleCancel}
            className="p-2 text-gray-500 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <>
          <span
            className="flex-1 text-left cursor-pointer text-gray-900 hover:text-gray-700"
            onClick={() => setIsEditing(true)}
          >
            {task.text}
          </span>

          <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {task.pomodorosCompleted > 0 && (
              <div className="flex items-center space-x-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                <span>🍅</span>
                <span>{task.pomodorosCompleted}</span>
              </div>
            )}

            <button
              onClick={() => setIsEditing(true)}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              title="Edit task"
            >
              <Edit2 className="w-4 h-4" />
            </button>

            <button
              onClick={() => onStartPomodoro(task.id)}
              className={clsx(
                'p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-all duration-200',
                'hover:scale-110 active:scale-95 shadow-md hover:shadow-lg'
              )}
              title="Start Pomodoro"
            >
              <Timer className="w-4 h-4" />
            </button>

            <button
              onClick={() => onDelete(task.id)}
              className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete task"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}