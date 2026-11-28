"use client";

import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import theme from "../theme/theme";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';

export default function RootLayout({
    children,
}: {
  children: React.ReactNode;
}) {
  return (
    // suppressHydrationWarning: InitColorSchemeScript adds the light/dark class
    // to <html> before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* Applies the saved (or system) color scheme before paint, so there's no flash */}
        <InitColorSchemeScript attribute="class" />
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
