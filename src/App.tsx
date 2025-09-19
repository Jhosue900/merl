import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Comunicados from './components/Comunicados';
import PQR from './components/PQR';
import CalculadoraNotas from './components/CalculadoraNotas';
import Calendario from './components/Calendario';
import Login from './components/Login';

function App() {
  const [activeTab, setActiveTab] = useState('comunicados');
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  const handleLogin = (email: string) => {
    setIsLoggedIn(true);
    setUserEmail(email);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail('');
    setActiveTab('comunicados');
  };
  const renderContent = () => {
    switch (activeTab) {
      case 'comunicados':
        return <Comunicados />;
      case 'pqr':
        return <PQR />;
      case 'notas':
        return <CalculadoraNotas />;
      case 'calendario':
        return <Calendario />;
      default:
        return <Comunicados />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        isLoggedIn={isLoggedIn}
        onLoginClick={() => setShowLogin(true)}
        onLogout={handleLogout}
        userEmail={userEmail}
      />
      <main className="py-8">
        {renderContent()}
      </main>
      
      {showLogin && (
        <Login 
          onLogin={handleLogin}
          onClose={() => setShowLogin(false)}
        />
      )}
    </div>
  );
}

export default App;