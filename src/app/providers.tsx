'use client';

import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';

import { TooltipProvider } from '@/components';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AppRouterCacheProvider>
      <TooltipProvider delayDuration={0}>{children}</TooltipProvider>
    </AppRouterCacheProvider>
  );
}
