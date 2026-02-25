import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const MainContent = () => {
  const { isDarkMode } = useContext(ThemeContext);

  return (
    <main style={{ 
      height: '100vh', 
      padding: '40px', 
      background: isDarkMode ? '#1a1a1a' : '#fff', 
      color: isDarkMode ? '#ccc' : '#333' 
    }}>
      <h2>Welcome to the Dashboard</h2>
      <p>Context is currently broadcasting: <b>{isDarkMode ? "Dark Mode" : "Light Mode"}</b></p>
    </main>
  );
};

export default MainContent;