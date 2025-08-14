import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Tags, Layers, Package, QrCode } from 'lucide-react';

const AdminNavbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { 
      path: '/admin/categories', 
      icon: Tags, 
      label: 'Catégories',
      exact: true
    },
    { 
      path: '/admin/subcategories', 
      icon: Layers, 
      label: 'Sous-catégories' 
    },
    { 
      path: '/admin/products', 
      icon: Package, 
      label: 'Produits' 
    },
    { 
      path: '/admin/qrcode', 
      icon: QrCode, 
      label: 'Code QR' 
    }
  ];

  const isActive = (path: string, exact?: boolean) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <nav className="bg-white shadow-md border-b border-gray-200 sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-start py-4">
          <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
            <div className="flex space-x-2 min-w-max">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path, item.exact);
                
                return (
                  <button
                    key={item.path}
                    onClick={() => handleNavigation(item.path)}
                    className={`flex items-center px-4 py-2 rounded-full font-medium transition-all duration-200 whitespace-nowrap ${
                      active
                        ? 'bg-blue-700 text-white shadow-md transform scale-105'
                        : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md hover:transform hover:scale-105'
                    }`}
                  >
                    <Icon size={18} className="mr-2 flex-shrink-0" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;