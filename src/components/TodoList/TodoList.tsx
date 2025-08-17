import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { TodoItem } from './TodoItem';
import { AddTaskForm } from './AddTaskForm';
import { useTodo } from '../../contexts/TodoContext';
import { Task } from '../../types';

export function TodoList() {
  const { state, dispatch } = useTodo();
  const { tasks, completedTasks } = state;
  const [showCompleted, setShowCompleted] = useState(false);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const items = Array.from(tasks);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    dispatch({ type: 'REORDER_TASKS', payload: items });
  };

  const handleAddTask = (text: string) => {
    dispatch({ type: 'ADD_TASK', payload: text });
  };

  const handleUpdateTask = (id: string, text: string) => {
    dispatch({ type: 'UPDATE_TASK', payload: { id, text } });
  };

  const handleDeleteTask = (id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  };

  const handleCompleteTask = (id: string) => {
    dispatch({ type: 'COMPLETE_TASK', payload: id });
  };

  const handleStartPomodoro = (taskId: string) => {
    dispatch({ type: 'START_POMODORO', payload: taskId });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Today's Tasks</h2>
        <AddTaskForm onAddTask={handleAddTask} />
      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🍅</span>
          </div>
          <p className="text-gray-500 mb-2">No tasks yet</p>
          <p className="text-sm text-gray-400">Add a task above to get started with the Pomodoro technique</p>
        </div>
      ) : (
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="tasks">
            {(provided, snapshot) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className={`space-y-3 ${
                  snapshot.isDraggingOver ? 'bg-gray-50 rounded-lg p-2' : ''
                }`}
              >
                {tasks.map((task, index) => (
                  <Draggable key={task.id} draggableId={task.id} index={index}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={`${
                          snapshot.isDragging ? 'rotate-2 shadow-xl' : ''
                        } transition-transform`}
                      >
                        <TodoItem
                          task={task}
                          onUpdate={handleUpdateTask}
                          onDelete={handleDeleteTask}
                          onComplete={handleCompleteTask}
                          onStartPomodoro={handleStartPomodoro}
                        />
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      )}

      {completedTasks.length > 0 && (
        <div className="mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={() => setShowCompleted(!showCompleted)}
            className="flex items-center justify-between w-full text-left text-sm font-medium text-gray-700 hover:text-gray-900 mb-4"
          >
            <span>Completed Tasks ({completedTasks.length})</span>
            <span className={`transform transition-transform ${showCompleted ? 'rotate-180' : ''}`}>
              ▼
            </span>
          </button>

          {showCompleted && (
            <div className="space-y-2">
              {completedTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg opacity-75"
                >
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="flex-1 text-gray-600 line-through">{task.text}</span>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <span>🍅 {task.pomodorosCompleted}</span>
                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}