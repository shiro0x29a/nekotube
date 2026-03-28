'use client';

import { ReactQueryProvider } from './ReactQueryProvider';
import { ThemeProvider } from './ThemeProvider';
import { AuthProvider } from './AuthProvider';
import { MantineProvider, ColorSchemeScript } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import '@/i18n';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ColorSchemeScript />
      <ReactQueryProvider>
        <ThemeProvider>
          <MantineProvider defaultColorScheme="auto">
            <AuthProvider>
              {children}
              <Notifications position="top-right" />
            </AuthProvider>
          </MantineProvider>
        </ThemeProvider>
      </ReactQueryProvider>
    </>
  );
}
