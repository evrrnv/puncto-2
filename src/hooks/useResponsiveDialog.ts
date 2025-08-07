import { useMediaQuery } from './useMediaQuery';

export const useResponsiveDialog = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  return { isMobile };
};
