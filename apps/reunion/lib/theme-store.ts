export type ThemeState = {
  isDark: boolean;
  updatedAt: number;
};

const globalStore = globalThis as typeof globalThis & {
  __sylkTheme?: ThemeState;
};

export function getThemeState(): ThemeState {
  if (!globalStore.__sylkTheme) {
    globalStore.__sylkTheme = { isDark: false, updatedAt: Date.now() };
  }
  return globalStore.__sylkTheme;
}

export function setThemeState(isDark: boolean): ThemeState {
  globalStore.__sylkTheme = { isDark, updatedAt: Date.now() };
  return globalStore.__sylkTheme;
}
