import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const Header = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <header style={{ 
      padding: '20px', 
      background: isDarkMode ? '#333' : '#eee', 
      color: isDarkMode ? '#fff' : '#000' 
    }}>
      <h1>MovieStream 🎬</h1>
      <button onClick={toggleTheme}>
        {isDarkMode ? "Switch to Light ☀️" : "Switch to Dark 🌙"}
      </button>
    </header>
  );
};

export default Header;