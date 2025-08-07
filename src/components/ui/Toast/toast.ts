import {
  toast as toastify,
  ToastOptions,
  ToastContent,
  Id,
} from 'react-toastify';

export type ToastType = 'success' | 'error' | 'info' | 'warning';
export type ToastPosition =
  | 'top-right'
  | 'top-center'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-center'
  | 'bottom-left';

export interface ToastProps extends Omit<ToastOptions, 'type'> {
  content: ToastContent;
  type?: ToastType;
}

// Default configuration for toast
const defaultOptions: Omit<ToastOptions, 'type'> = {
  position: 'top-right',
  autoClose: 5000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
};

// Utility function to merge default options with user options
const mergeOptions = (options?: Omit<ToastOptions, 'type'>): ToastOptions => ({
  ...defaultOptions,
  ...options,
});

/**
 * Show a toast notification
 */
export const toast = {
  /**
   * Show a success toast
   */
  success: (
    content: ToastContent,
    options?: Omit<ToastOptions, 'type'>,
  ): Id => {
    return toastify.success(content, mergeOptions(options));
  },

  /**
   * Show an error toast
   */
  error: (content: ToastContent, options?: Omit<ToastOptions, 'type'>): Id => {
    return toastify.error(content, mergeOptions(options));
  },

  /**
   * Show an info toast
   */
  info: (content: ToastContent, options?: Omit<ToastOptions, 'type'>): Id => {
    return toastify.info(content, mergeOptions(options));
  },

  /**
   * Show a warning toast
   */
  warning: (
    content: ToastContent,
    options?: Omit<ToastOptions, 'type'>,
  ): Id => {
    return toastify.warning(content, mergeOptions(options));
  },

  /**
   * Show a default toast
   */
  default: (content: ToastContent, options?: ToastOptions): Id => {
    return toastify(content, mergeOptions(options));
  },

  /**
   * Update an existing toast
   */
  update: (
    toastId: Id,
    content: ToastContent,
    options?: ToastOptions,
  ): void => {
    toastify.update(toastId, {
      render: content,
      ...options,
    });
  },

  /**
   * Dismiss a specific toast
   */
  dismiss: (toastId?: Id): void => {
    toastify.dismiss(toastId);
  },

  /**
   * Dismiss all toasts
   */
  dismissAll: (): void => {
    toastify.dismiss();
  },

  /**
   * Check if a toast is active
   */
  isActive: (toastId: Id): boolean => {
    return toastify.isActive(toastId);
  },

  /**
   * Create a toast with a loading spinner that can be updated later
   */
  loading: (
    content: ToastContent,
    options?: Omit<ToastOptions, 'type'>,
  ): Id => {
    return toastify.loading(content, mergeOptions(options));
  },
};

export default toast;
