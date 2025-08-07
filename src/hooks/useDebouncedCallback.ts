'use client';

import { useEffect, useRef } from 'react';

import { debounce, DebouncedFunc } from 'lodash';

/**
 * A reusable debounced callback hook
 * @param callback - function to debounce
 * @param delay - debounce delay in ms
 * @returns debounced version of the callback
 */
export const useDebouncedCallback = <T extends (...args: unknown[]) => unknown>(
  callback: T,
  delay: number,
): DebouncedFunc<T> => {
  const debouncedRef = useRef<DebouncedFunc<T>>(debounce(callback, delay));

  useEffect(() => {
    debouncedRef.current = debounce(callback, delay);
    return () => {
      debouncedRef.current.cancel();
    };
  }, [callback, delay]);

  return debouncedRef.current;
};
