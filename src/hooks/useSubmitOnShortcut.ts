import { useCallback } from 'react';

export const useSubmitOnShortcut = (callback: () => void) => {
  return useCallback(
    (e: React.KeyboardEvent<HTMLElement>) => {
      const isMac = navigator.platform.toLowerCase().includes('mac');
      const isCmdEnter = isMac && e.metaKey && e.key === 'Enter';
      const isCtrlEnter = !isMac && e.ctrlKey && e.key === 'Enter';

      if (isCmdEnter || isCtrlEnter) {
        e.preventDefault();
        e.stopPropagation();
        callback();
      }
    },
    [callback],
  );
};
