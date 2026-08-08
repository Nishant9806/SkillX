import React, { createContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  // 1. Get saved theme or default to 'dark'
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('skillx-theme') || 'dark';
  });

  useEffect(() => {
    // 2. Apply the attribute to <html> tag
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('skillx-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export { ThemeContext, ThemeProvider };