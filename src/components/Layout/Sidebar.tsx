import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Users, 
  Calendar, 
  DollarSign, 
  Building, 
  User, 
  BookOpen,
  ClipboardList,
  Settings,
  BarChart3,
  FileText,
  Building2
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const menuItems = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/students', icon: Users, label: 'Alunos' },
    { path: '/enrollments', icon: BookOpen, label: 'Matrículas' },
    { path: '/attendance', icon: ClipboardList, label: 'Frequência' },
    { path: '/schedule', icon: Calendar, label: 'Agenda Semanal' },
    { path: '/financial', icon: DollarSign, label: 'Financeiro' },
    { path: '/reports', icon: BarChart3, label: 'Relatórios' },
  ];

  const settingsItems = [
    { path: '/rooms', icon: Building, label: 'Salas' },
    { path: '/professionals', icon: User, label: 'Profissionais' },
    { path: '/plans', icon: FileText, label: 'Planos' },
    { path: '/settings/studio', icon: Building2, label: 'Estúdio' },
  ];

  return (
    <div className="bg-gray-900 text-white w-64 min-h-screen p-4 flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-blue-400">PilatesManager</h1>
        <p className="text-gray-400 text-sm">Sistema de Gestão</p>
      </div>
      
      <nav className="space-y-2 flex-grow">
        <p className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">Principal</p>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}

        <p className="px-3 pt-6 pb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">Configurações</p>
        {settingsItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto">
         <NavLink
            to="/settings/studio"
            className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
          >
            <Settings size={20} />
            <span>Configurações</span>
          </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
