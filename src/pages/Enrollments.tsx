import React, { useState } from 'react';
import { Plus, BookOpen, Loader2, Search, Edit, XCircle } from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Modal from '../components/UI/Modal';
import EnrollmentForm from '../components/Enrollments/EnrollmentForm';
import { useEnrollments } from '../hooks/useSupabase';

const Enrollments: React.FC = () => {
  const { enrollments, loading, error, updateEnrollmentStatus } = useEnrollments();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEnrollment, setEditingEnrollment] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleOpenModal = (enrollment: any = null) => {
    setEditingEnrollment(enrollment);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingEnrollment(null);
    setIsModalOpen(false);
  };

  const handleCancelEnrollment = async (id: string) => {
    if (window.confirm('Tem certeza que deseja cancelar esta matrícula? Esta ação não pode ser desfeita.')) {
      try {
        await updateEnrollmentStatus(id, 'canceled');
      } catch (err) {
        alert(err instanceof Error ? err.message : 'Erro ao cancelar matrícula');
      }
    }
  };

  const filteredEnrollments = enrollments.filter(e => 
    e.students.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const daysOfWeekMap: { [key: number]: string } = {
    1: 'Seg', 2: 'Ter', 3: 'Qua', 4: 'Qui', 5: 'Sex', 6: 'Sáb', 0: 'Dom'
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Matrículas</h1>
          <p className="text-gray-600">Gerencie as matrículas dos alunos</p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <Plus size={20} className="mr-2" />
          Nova Matrícula
        </Button>
      </div>

      <Card>
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar por nome do aluno..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            <span className="ml-2 text-gray-600">Carregando matrículas...</span>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800">Erro: {error}</p>
          </div>
        ) : filteredEnrollments.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <BookOpen className="h-12 w-12 mx-auto mb-2 text-gray-300" />
            <p>Nenhuma matrícula encontrada</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Aluno</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Plano</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Horários</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Período</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredEnrollments.map((enrollment) => (
                  <tr key={enrollment.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-gray-900">{enrollment.students.name}</td>
                    <td className="py-3 px-4 text-gray-700">{enrollment.plans.name}</td>
                    <td className="py-3 px-4 text-gray-700 text-sm">
                      {enrollment.class_schedules.map((s: any) => (
                        <div key={s.id}>{`${daysOfWeekMap[s.day_of_week]} às ${s.time}`}</div>
                      ))}
                    </td>
                    <td className="py-3 px-4 text-gray-700 text-sm">
                      {new Date(enrollment.start_date).toLocaleDateString('pt-BR')} - {new Date(enrollment.end_date).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        enrollment.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                      }`}>
                        {enrollment.status === 'active' ? 'Ativa' : 'Cancelada'}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleOpenModal(enrollment)}
                          className="text-blue-600 hover:text-blue-800 p-1"
                          title="Editar Horários (em breve)"
                          disabled // TODO: Implement edit functionality
                        >
                          <Edit size={16} />
                        </button>
                        {enrollment.status === 'active' && (
                          <button
                            onClick={() => handleCancelEnrollment(enrollment.id)}
                            className="text-red-600 hover:text-red-800 p-1"
                            title="Cancelar Matrícula"
                          >
                            <XCircle size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingEnrollment ? 'Editar Matrícula' : 'Nova Matrícula'}
        size="xl"
      >
        <EnrollmentForm
          enrollment={editingEnrollment}
          onClose={handleCloseModal}
        />
      </Modal>
    </div>
  );
};

export default Enrollments;
