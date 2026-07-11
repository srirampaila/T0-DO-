import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(() => {
    return localStorage.getItem('taskflow_theme') || 'light';
  });

  const setTheme = (newTheme) => {
    setThemeState(newTheme);
    localStorage.setItem('taskflow_theme', newTheme);
  };

  useEffect(() => {
    const root = window.document.documentElement;
    // Remove all existing theme classes
    root.classList.remove('theme-dark', 'theme-light', 'theme-purple', 'theme-blue', 'theme-green');
    // Add active theme class
    root.classList.add(`theme-${theme}`);
    
    // Add 'dark' class to enable Tailwind's dark selector for all dark-based themes
    if (theme === 'light') {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
