import React from 'react';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'react-hot-toast';
import { MotionConfig } from 'framer-motion';
import { PathProvider } from '@/lib/router';
import { Experience } from '@/components/fx/Experience';
import { CookieNotice } from '@/components/CookieNotice';

/** Providers shared by every page: theme, path (for nav state), toasts, reduced motion. */
export function Root({ pathname, children }: { pathname: string; children: React.ReactNode }) {
  return (
    <PathProvider pathname={pathname}>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
        {/* "user" = honour the visitor's OS "reduce motion" setting for all framer-motion animations */}
        <MotionConfig reducedMotion="user">
          <Toaster
            position="top-right"
            toastOptions={{ ariaProps: { role: 'status', 'aria-live': 'polite' } }}
          />
          <Experience />
          {children}
          <CookieNotice />
        </MotionConfig>
      </ThemeProvider>
    </PathProvider>
  );
}
