import { useEffect } from 'react';
import { useTodo } from '../contexts/TodoContext';

export function useKeyboardShortcuts() {
  const { state, dispatch } = useTodo();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      // Don't trigger shortcuts when typing in inputs
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (event.code) {
        case 'Space':
          event.preventDefault();
          if (state.timerStatus === 'running') {
            dispatch({ type: 'UPDATE_TIMER', payload: { status: 'paused', timeRemaining: state.timeRemaining } });
          } else if (state.timerStatus === 'paused') {
            dispatch({ type: 'UPDATE_TIMER', payload: { status: 'running', timeRemaining: state.timeRemaining } });
          }
          break;

        case 'KeyN':
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            // Focus on add task input - this would be implemented in the component
            const addTaskInput = document.querySelector('[data-add-task-input]') as HTMLInputElement;
            if (addTaskInput) {
              addTaskInput.focus();
            }
          }
          break;

        case 'KeyS':
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            // Open settings - this would trigger a custom event or state change
            document.dispatchEvent(new CustomEvent('open-settings'));
          }
          break;

        case 'Escape':
          if (state.timerStatus !== 'idle') {
            dispatch({ type: 'RESET_TIMER' });
          }
          break;
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [state.timerStatus, state.timeRemaining, dispatch]);
}