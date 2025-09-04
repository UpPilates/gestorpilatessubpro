import React, { useState, useEffect } from 'react';
import { useStudio } from '../../hooks/useSupabase';
import Button from '../UI/Button';
import { Loader2, Save } from 'lucide-react';

const StudioInfo: React.FC = () => {
  const { studio, loading, error, updateStudio } = useStudio();
  const [formData, setFormData] = useState({
    name: '',
    fantasy_name: '',
    cnpj: '',
    email: '',
    phone: '',
    address: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{type: 'success' | 'error', message: string} | null>(null);

  useEffect(() => {
    if (studio) {
      setFormData({
        name: studio.name || '',
        fantasy_name: studio.fantasy_name || '',
        cnpj: studio.cnpj || '',
        email: studio.email || '',
        phone: studio.phone || '',
        address: studio.address || '',
      });
    }
  }, [studio]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);
    try {
      await updateStudio(formData);
      setFeedback({ type: 'success', message: 'Informações atualizadas com sucesso!' });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Ocorreu um erro.';
      setFeedback({ type: 'error', message: `Erro ao atualizar: ${errorMessage}` });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setFeedback(null), 5000);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error) {
    return <p className="text-red-500">Erro ao carregar informações do estúdio: {error}</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="fantasy_name" className="block text-sm font-medium text-gray-700">Nome Fantasia</label>
          <input type="text" name="fantasy_name" id="fantasy_name" value={formData.fantasy_name} onChange={handleInputChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
        </div>
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Razão Social</label>
          <input type="text" name="name" id="name" value={formData.name} onChange={handleInputChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
        </div>
        <div>
          <label htmlFor="cnpj" className="block text-sm font-medium text-gray-700">CNPJ / CPF</label>
          <input type="text" name="cnpj" id="cnpj" value={formData.cnpj} onChange={handleInputChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">E-mail</label>
          <input type="email" name="email" id="email" value={formData.email} onChange={handleInputChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Telefone</label>
          <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleInputChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
        </div>
        <div>
          <label htmlFor="address" className="block text-sm font-medium text-gray-700">Endereço</label>
          <input type="text" name="address" id="address" value={formData.address} onChange={handleInputChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
        </div>
      </div>
      <div className="flex items-center justify-end space-x-4">
        {feedback && (
          <p className={`text-sm ${feedback.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
            {feedback.message}
          </p>
        )}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : <Save className="h-5 w-5 mr-2" />}
          Salvar Alterações
        </Button>
      </div>
    </form>
  );
};

export default StudioInfo;
