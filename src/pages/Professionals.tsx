import React, { useState } from 'react';
import { Plus, Edit, Trash2, User, Phone, Mail, Award, Loader2 } from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Modal from '../components/UI/Modal';
import { useProfessionals } from '../hooks/useSupabase';

const Professionals: React.FC = () => {
  const { professionals, loading, error, addProfessional, updateProfessional, deleteProfessional } = useProfessionals();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProfessional, setEditingProfessional] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    specialty: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      if (editingProfessional) {
        await updateProfessional(editingProfessional.id, formData);
      } else {
        await addProfessional(formData);
      }
      handleCloseModal();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Erro ao salvar profissional');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (professional: any) => {
    setEditingProfessional(professional);
    setFormData({
      name: professional.name,
      phone: professional.phone || '',
      email: professional.email || '',
      specialty: professional.specialty || ''
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (professionalId: string) => {
    if (window.confirm('Tem certeza que deseja excluir este profissional?')) {
      try {
        await deleteProfessional(professionalId);
      } catch (err) {
        alert(err instanceof Error ? err.message : 'Erro ao excluir profissional');
      }
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProfessional(null);
    setFormData({
      name: '',
      phone: '',
      email: '',
      specialty: ''
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        <span className="ml-2 text-gray-600">Carregando profissionais...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">Erro: {error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Profissionais</h1>
          <p className="text-gray-600">Gerencie os instrutores do seu estúdio</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={20} className="mr-2" />
          Novo Profissional
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {professionals.map((professional) => (
          <Card key={professional.id} className="hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <User className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{professional.name}</h3>
                    {professional.specialty && (
                      <p className="text-sm text-gray-600 flex items-center mt-1">
                        <Award size={14} className="mr-1" />
                        {professional.specialty}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex space-x-1">
                  <button
                    onClick={() => handleEdit(professional)}
                    className="text-blue-600 hover:text-blue-800 p-1"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(professional.id)}
                    className="text-red-600 hover:text-red-800 p-1"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {professional.phone && (
                  <div className="flex items-center text-gray-600">
                    <Phone size={14} className="mr-2" />
                    <span className="text-sm">{professional.phone}</span>
                  </div>
                )}
                
                {professional.email && (
                  <div className="flex items-center text-gray-600">
                    <Mail size={14} className="mr-2" />
                    <span className="text-sm">{professional.email}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-500">
                  Cadastrado em: {new Date(professional.created_at).toLocaleDateString('pt-BR')}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {professionals.length === 0 && (
        <Card>
          <div className="text-center py-8 text-gray-500">
            <User className="h-12 w-12 mx-auto mb-2 text-gray-300" />
            <p>Nenhum profissional cadastrado</p>
            <Button onClick={() => setIsModalOpen(true)} className="mt-4">
              Cadastrar Primeiro Profissional
            </Button>
          </div>
        </Card>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingProfessional ? 'Editar Profissional' : 'Novo Profissional'}
        size="md"
      >
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nome Completo *
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Ana Silva"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Telefone
            </label>
            <input
              type="tel"
              placeholder="(11) 99999-9999"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              E-mail
            </label>
            <input
              type="email"
              placeholder="ana@studio.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Especialidade
            </label>
            <input
              type="text"
              placeholder="Ex: Pilates Clássico"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={formData.specialty}
              onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="secondary" onClick={handleCloseModal}>
              Cancelar
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
              {editingProfessional ? 'Atualizar' : 'Cadastrar'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Professionals;
