import React, { useState } from 'react';
import LoginScreen from './screens/LoginScreen';
import BottomNav from './components/BottomNav';
import DashboardScreen from './screens/DashboardScreen';
// Placeholder imports for other screens
import LogScreen from './screens/LogScreen';
// Placeholder imports for other screens
import TrendsScreen from './screens/TrendsScreen';
// Placeholder imports for other screens
import RemindersScreen from './screens/RemindersScreen';
// Placeholder imports for other screens
import ProfileScreen from './screens/ProfileScreen';
// Placeholder imports for other screens


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('dashboard');

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard': return <DashboardScreen onNavigate={setCurrentScreen} />;
      case 'log': return <LogScreen onNavigate={setCurrentScreen} />;
      case 'trends': return <TrendsScreen />;
      case 'reminders': return <RemindersScreen />;
      case 'profile': return <ProfileScreen />;
      default: return <DashboardScreen />;
    }
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <>
      <main style={{ flex: 1, overflowY: 'auto' }}>
        {renderScreen()}
      </main>
      <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
    </>
  );
}

export default App;
