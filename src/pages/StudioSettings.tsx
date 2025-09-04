import React, { useState } from 'react';
import { Building2, Clock, Loader2 } from 'lucide-react';
import Card from '../components/UI/Card';
import StudioInfo from '../components/Studio/StudioInfo';
import RoomSchedules from '../components/Studio/RoomSchedules';

const StudioSettings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'info' | 'hours'>('info');

  const tabs = [
    { id: 'info', label: 'Informações do Estúdio', icon: Building2 },
    { id: 'hours', label: 'Horários de Funcionamento', icon: Clock },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Configurações do Estúdio</h1>
        <p className="text-gray-600">Gerencie as informações e horários de funcionamento.</p>
      </div>

      <Card>
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-6" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'info' | 'hours')}
                className={`${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
              >
                <tab.icon className="mr-2 h-5 w-5" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-6">
          {activeTab === 'info' && <StudioInfo />}
          {activeTab === 'hours' && <RoomSchedules />}
        </div>
      </Card>
    </div>
  );
};

export default StudioSettings;
