import React from 'react';
import { useLocation } from 'react-router-dom';
import { User, LogOut, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface HeaderProps {
  // Props interface kept for compatibility but onToggleSidebar removed
}

const Header: React.FC<HeaderProps> = () => {
  const location = useLocation();
  const { user, logout, isAuthenticated } = useAuth();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isPublicRoute = location.pathname === '/' || location.pathname.startsWith('/category');

  // Ne pas afficher le header sur les pages publiques
  if (isPublicRoute) {
    return null;
  }

  return (
    <header className="bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            {isAdminRoute && (
              <div className="flex items-center space-x-2 text-2xl font-bold text-blue-600">
                <span>Epiphany</span>
              </div>
            )}
          </div>

          {isAdminRoute && (
            <nav className="flex items-center space-x-4">
            {isAuthenticated && (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-gray-700">
                  <User size={20} />
                  <span className="hidden sm:block"> {user?.username}</span>
                </div>
                
                <button
                  onClick={logout}
                  className="flex items-center space-x-1 px-3 py-2 rounded-md text-red-600 hover:text-red-700 hover:bg-red-50 transition-all duration-200"
                >
                  <LogOut size={20} />
                  
                </button>
              </div>
            )}
            </nav>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;