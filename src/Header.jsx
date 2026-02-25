// src/components/Header.jsx
import { useContext } from 'react';
import { ThemeContext } from './context/ThemeContext';

const Header = () => {
  // 3. Tuning in using the hook!
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <header className={isDarkMode ? "bg-black text-white" : "bg-white text-black"}>
      <h1>MovieStream</h1>
      <button onClick={toggleTheme}>
        {isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </header>
  );
};