import { useEffect, useState } from 'react';

interface ShortcutCallbacks {
  onToggleFilter?: () => void;
  onCreatePost?: () => void;
  onUploadImage?: () => void;
}

export function useKeyboardShortcuts(callbacks: ShortcutCallbacks) {
  const [commandBuffer, setCommandBuffer] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check if user is typing in an input/textarea
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        return;
      }

      // If we're in command mode, handle the second key
      if (commandBuffer === '/') {
        if (e.key === '/') {
          e.preventDefault();
          callbacks.onToggleFilter?.();
          setCommandBuffer('');
        } else if (e.key === 'p' || e.key === 'P') {
          e.preventDefault();
          callbacks.onCreatePost?.();
          setCommandBuffer('');
        } else if (e.key === 's' || e.key === 'S') {
          e.preventDefault();
          callbacks.onUploadImage?.();
          setCommandBuffer('');
        } else if (e.key === 'Escape') {
          setCommandBuffer('');
        } else if (e.key !== 'Shift' && e.key !== 'Control' && e.key !== 'Alt' && e.key !== 'Meta') {
          // Reset command buffer if invalid key pressed
          setCommandBuffer('');
        }
      } else if (e.key === '/') {
        // Enter command mode when / is pressed
        e.preventDefault();
        setCommandBuffer('/');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [commandBuffer, callbacks]);

  return commandBuffer;
}
