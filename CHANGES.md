# Claude adding dark mode toggle

## Summary of changes:

- src/components/theme-provider.tsx — new ThemeProvider/useTheme, tracks "light" | "dark" | "system" in localStorage, toggles the .dark class on <html>, and re-syncs when in "system" mode via a matchMedia listener.
- src/components/mode-toggle.tsx — new toggle button (Sun/Moon/Monitor from lucide-react) that cycles system → light → dark.
- src/main.tsx — wraps the app in <ThemeProvider>.
- src/components/NavBar.tsx — renders <ModeToggle /> in the nav.
- index.html — inline pre-hydration script that reads the stored preference (or OS preference) and sets .dark before React mounts, avoiding a flash of the wrong theme.
- tsconfig.app.json / vite.config.ts — added the @/\* path alias and matching resolve.alias, which were missing since the earlier shadcn setup only wired the alias into the root tsconfig.json (not the project actually used to compile src/). This was pre-existing breakage, confirmed via tsc -p tsconfig.app.json, and blocked the new files as well as the existing shadcn ui/ components.
