import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import Button from '../components/UI/Button';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
      <div className="mb-8">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">Página não encontrada</h2>
        <p className="text-gray-600 max-w-md">
          A página que você está procurando não existe ou foi movida para outro local.
        </p>
      </div>
      
      <div className="flex space-x-4">
        <Link to="/">
          <Button>
            <Home size={20} className="mr-2" />
            Ir para Dashboard
          </Button>
        </Link>
        <Button 
          variant="secondary" 
          onClick={() => window.history.back()}
        >
          <ArrowLeft size={20} className="mr-2" />
          Voltar
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
