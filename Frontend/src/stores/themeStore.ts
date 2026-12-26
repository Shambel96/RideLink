import { create } from 'zustand';

type Theme = 'light' | 'dark';
const storageKey = 'ridelink-theme';

const initialTheme = (): Theme => {
  try {
    return localStorage.getItem(storageKey) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
};

export const useThemeStore = create<{
  theme: Theme;
  toggleTheme: () => void;
  syncTheme: (theme: Theme) => void;
}>((set, get) => ({
  theme: initialTheme(),
  toggleTheme: () => {
    const theme = get().theme === 'dark' ? 'light' : 'dark';
    set({ theme });
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // The theme still works when browser storage is unavailable.
    }
  },
  syncTheme: (theme) => set({ theme }),
}));

export function initializeTheme() {
  let releaseFrame = 0;
  const applyTheme = (theme: Theme) => {
    const root = document.documentElement;
    if (root.classList.contains('theme-dark') === (theme === 'dark')) return;

    // Apply foreground and background colors in the same frame.
    root.classList.add('theme-switching');
    root.classList.toggle('theme-dark', theme === 'dark');
    cancelAnimationFrame(releaseFrame);
    releaseFrame = requestAnimationFrame(() => {
      releaseFrame = requestAnimationFrame(() => {
        root.classList.remove('theme-switching');
      });
    });
  };

  applyTheme(useThemeStore.getState().theme);
  useThemeStore.subscribe(({ theme }) => applyTheme(theme));
  window.addEventListener('storage', (event) => {
    if (event.key === storageKey || event.key === null) {
      useThemeStore.getState().syncTheme(initialTheme());
    }
  });
}
