import { ThemeProvider as NextThemes } from "next-themes";
import type { ReactNode } from "react";

/** App-wide theme controller. next-themes writes a `.dark` class on <html>
    (the variant theme.css keys off) and persists the choice; the brand chrome
    reads `resolvedTheme` instead of the old hardcoded isDark flag. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  // index.html sets the initial theme. Keep the server-rendering script inert
  // in this client-only app and let the provider apply saved preferences.
  return (
    <NextThemes
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
      storageKey="chronosolve-theme"
      scriptProps={{ type: "text/plain" }}
    >
      {children}
    </NextThemes>
  );
}
