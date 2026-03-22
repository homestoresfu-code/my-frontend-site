// src/components/ToggleThemeButton.js
import React from 'react';

export default function ToggleThemeButton({ theme, setTheme }) {
  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="fixed top-4 right-4 bg-yellow-400 text-black px-3 py-1 rounded"
    >
      Switch to {theme === 'dark' ? 'Light' : 'Dark'} Theme
    </button>
  );
}
