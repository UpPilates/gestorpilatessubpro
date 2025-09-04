import React from 'react';
import { Bell, User } from 'lucide-react';

const Header: React.FC = () => {
  const today = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Bem-vindo ao PilatesManager</h2>
          <p className="text-gray-600 text-sm capitalize">{today}</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="relative p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              3
            </span>
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="bg-blue-500 text-white rounded-full p-2">
              <User size={20} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-800">Administrador</p>
              <p className="text-xs text-gray-600">admin@studio.com</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
