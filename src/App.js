import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import ThemeContext from './context/ThemeContext';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import UserDetails from './components/UserDetails';
import Home from './components/Home';
import About from './components/About';
import NotFound from './components/NotFound';
import './App.css';

function App() {
  const [isDark, setIsDark] = React.useState(false);

  const toggleTheme = () => {
    setIsDark(prevState => !prevState);
  };

  return (
    <ThemeContext.Provider value={{ isDarkTheme: isDark, toggleTheme }}>
      <UserProvider>
        <div className={`app ${isDark ? 'dark' : 'light'}`}>
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/user/:id" element={<UserDetails />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </UserProvider>
    </ThemeContext.Provider>
  );
}

export default App;
