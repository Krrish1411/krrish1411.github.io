import React, { createContext, useContext, useEffect } from 'react';
import { ThemePreset, ColorMode } from '../types';

interface ThemeContextType {
  preset: ThemePreset;
  colorMode: ColorMode;
  isDarkSurface: boolean;
}

const ThemeContext = createContext<ThemeContextType>({
  preset: 'journal',
  colorMode: 'light',
  isDarkSurface: false,
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-preset', 'journal');
    root.classList.remove('dark');
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        preset: 'journal',
        colorMode: 'light',
        isDarkSurface: false,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
