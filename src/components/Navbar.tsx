import React from 'react';
import { GraduationCap, User, LogOut } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isLoggedIn: boolean;
  onLoginClick: () => void;
  onLogout: () => void;
  userEmail?: string;
}

const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  setActiveTab, 
  isLoggedIn, 
  onLoginClick, 
  onLogout, 
  userEmail 
}) => {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-[#2d6730] p-2 rounded-lg">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Colegio San Martín</span>
          </div>

          {/* Navigation Tabs */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => setActiveTab('comunicados')}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'comunicados'
                  ? 'text-[#2d6730] bg-green-50'
                  : 'text-gray-600 hover:text-[#2d6730]'
              }`}
            >
              Comunicados
            </button>
            <button
              onClick={() => setActiveTab('pqr')}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'pqr'
                  ? 'text-[#2d6730] bg-green-50'
                  : 'text-gray-600 hover:text-[#2d6730]'
              }`}
            >
              PQR
            </button>
            <button
              onClick={() => setActiveTab('notas')}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'notas'
                  ? 'text-[#2d6730] bg-green-50'
                  : 'text-gray-600 hover:text-[#2d6730]'
              }`}
            >
              Calcular Notas
            </button>
            <button
              onClick={() => setActiveTab('calendario')}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'calendario'
                  ? 'text-[#2d6730] bg-green-50'
                  : 'text-gray-600 hover:text-[#2d6730]'
              }`}
            >
              Calendario
            </button>
          </div>

          {/* Login/Logout Button */}
          {isLoggedIn ? (
            <div className="flex items-center space-x-3">
              <span className="text-sm text-gray-600 hidden md:block">
                {userEmail}
              </span>
              <button 
                onClick={onLogout}
                className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span>Cerrar Sesión</span>
              </button>
            </div>
          ) : (
            <button 
              onClick={onLoginClick}
              className="flex items-center space-x-2 bg-[#2d6730] hover:bg-[#234f26] text-white px-4 py-2 rounded-lg transition-colors"
            >
              <User className="h-4 w-4" />
              <span>Iniciar Sesión</span>
            </button>
          )}
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <div className="flex space-x-4">
            <button
              onClick={() => setActiveTab('comunicados')}
              className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'comunicados'
                  ? 'text-[#2d6730] bg-green-50'
                  : 'text-gray-600 hover:text-[#2d6730]'
              }`}
            >
              Comunicados
            </button>
            <button
              onClick={() => setActiveTab('pqr')}
              className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'pqr'
                  ? 'text-[#2d6730] bg-green-50'
                  : 'text-gray-600 hover:text-[#2d6730]'
              }`}
            >
              PQR
            </button>
            <button
              onClick={() => setActiveTab('notas')}
              className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'notas'
                  ? 'text-[#2d6730] bg-green-50'
                  : 'text-gray-600 hover:text-[#2d6730]'
              }`}
            >
              Notas
            </button>
            <button
              onClick={() => setActiveTab('calendario')}
              className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'calendario'
                  ? 'text-[#2d6730] bg-green-50'
                  : 'text-gray-600 hover:text-[#2d6730]'
              }`}
            >
              Calendario
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;