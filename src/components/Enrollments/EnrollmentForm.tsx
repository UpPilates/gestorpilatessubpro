import React, { useState, useEffect, useMemo } from 'react';
import { useStudents, usePlans, useRooms, useProfessionals, useOperatingHours, useEnrollments } from '../../hooks/useSupabase';
import Button from '../UI/Button';
import { Loader2, ArrowRight, ArrowLeft, Plus, Trash2 } from 'lucide-react';

const daysOfWeek = [
  { id: 1, name: 'Segunda' },
  { id: 2, name: 'Terça' },
  { id: 3, name: 'Quarta' },
  { id: 4, name: 'Quinta' },
  { id: 5, name: 'Sexta' },
  { id: 6, name: 'Sábado' },
  { id: 0, name: 'Domingo' },
];

interface EnrollmentFormProps {
  enrollment: any | null;
  onClose: () => void;
}

const EnrollmentForm: React.FC<EnrollmentFormProps> = ({ enrollment, onClose }) => {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  
  // Form state
  const [studentId, setStudentId] = useState('');
  const [planId, setPlanId] = useState('');
  const [schedules, setSchedules] = useState<any[]>([]);

  // Data from hooks
  const { students, loading: studentsLoading } = useStudents();
  const { plans, loading: plansLoading } = usePlans();
  const { rooms, loading: roomsLoading } = useRooms();
  const { professionals, loading: profsLoading } = useProfessionals();
  const { operatingHours, loading: hoursLoading } = useOperatingHours();
  const { addEnrollment } = useEnrollments();

  const loading = studentsLoading || plansLoading || roomsLoading || profsLoading || hoursLoading;

  const selectedPlan = useMemo(() => plans.find(p => p.id === planId), [planId, plans]);
  const selectedStudent = useMemo(() => students.find(s => s.id === studentId), [studentId, students]);

  const handleAddSchedule = () => {
    setSchedules([...schedules, { day_of_week: 1, room_id: '', professional_id: '', time: '' }]);
  };

  const handleRemoveSchedule = (index: number) => {
    setSchedules(schedules.filter((_, i) => i !== index));
  };

  const handleScheduleChange = (index: number, field: string, value: any) => {
    const newSchedules = [...schedules];
    newSchedules[index][field] = value;
    if (field === 'room_id') {
      newSchedules[index].time = ''; // Reset time when room changes
    }
    setSchedules(newSchedules);
  };
  
  const getAvailableTimes = (roomId: string, dayOfWeek: number) => {
    if (!roomId || dayOfWeek === -1) return [];
    return operatingHours
      .filter(h => h.room_id === roomId && h.day_of_week === dayOfWeek)
      .map(h => h.start_time)
      .sort();
  };

  const handleSubmit = async () => {
    if (!selectedPlan || !selectedStudent || schedules.length === 0) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }
    setSubmitting(true);
    try {
      const startDate = new Date();
      const endDate = new Date();
      endDate.setDate(startDate.getDate() + selectedPlan.duration_days);

      const enrollmentData = {
        student_id: studentId,
        plan_id: planId,
        start_date: startDate.toISOString().split('T')[0],
        end_date: endDate.toISOString().split('T')[0],
        status: 'active',
      };

      const schedulesData = schedules.map(({ day_of_week, room_id, professional_id, time }) => ({
        day_of_week,
        room_id,
        professional_id,
        time,
      }));

      await addEnrollment(enrollmentData, schedulesData);
      onClose();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Erro ao criar matrícula');
    } finally {
      setSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Aluno *</label>
              <select
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Selecione um aluno</option>
                {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Plano *</label>
              <select
                value={planId}
                onChange={(e) => setPlanId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Selecione um plano</option>
                {plans.map(p => <option key={p.id} value={p.id}>{p.name} - R$ {p.price}</option>)}
              </select>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <h3 className="font-medium text-gray-800">Defina os horários das aulas</h3>
            {schedules.map((schedule, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-2 items-center p-3 bg-gray-50 rounded-lg">
                <select
                  value={schedule.day_of_week}
                  onChange={(e) => handleScheduleChange(index, 'day_of_week', parseInt(e.target.value))}
                  className="col-span-1 w-full px-2 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  {daysOfWeek.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
                <select
                  value={schedule.room_id}
                  onChange={(e) => handleScheduleChange(index, 'room_id', e.target.value)}
                  className="col-span-1 w-full px-2 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="">Sala</option>
                  {rooms.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
                <select
                  value={schedule.professional_id}
                  onChange={(e) => handleScheduleChange(index, 'professional_id', e.target.value)}
                  className="col-span-1 w-full px-2 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="">Profissional</option>
                  {professionals.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
                <select
                  value={schedule.time}
                  onChange={(e) => handleScheduleChange(index, 'time', e.target.value)}
                  disabled={!schedule.room_id}
                  className="col-span-1 w-full px-2 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="">Horário</option>
                  {getAvailableTimes(schedule.room_id, schedule.day_of_week).map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                <Button variant="danger" size="sm" onClick={() => handleRemoveSchedule(index)} className="flex items-center justify-center">
                  <Trash2 size={16} />
                </Button>
              </div>
            ))}
            <Button variant="secondary" onClick={handleAddSchedule}>
              <Plus size={16} className="mr-2" /> Adicionar Horário
            </Button>
          </div>
        );
      case 3:
        const startDate = new Date();
        const endDate = new Date();
        if (selectedPlan) {
          endDate.setDate(startDate.getDate() + selectedPlan.duration_days);
        }
        return (
          <div className="space-y-4">
            <h3 className="font-medium text-gray-800">Resumo da Matrícula</h3>
            <div className="p-4 bg-gray-50 rounded-lg space-y-3">
              <p><strong>Aluno:</strong> {selectedStudent?.name}</p>
              <p><strong>Plano:</strong> {selectedPlan?.name}</p>
              <p><strong>Duração:</strong> {selectedPlan?.duration_days} dias</p>
              <p><strong>Valor:</strong> R$ {selectedPlan?.price.toFixed(2)}</p>
              <p><strong>Período:</strong> {startDate.toLocaleDateString('pt-BR')} a {endDate.toLocaleDateString('pt-BR')}</p>
              <div>
                <strong>Horários:</strong>
                <ul className="list-disc list-inside ml-4">
                  {schedules.map((s, i) => (
                    <li key={i}>
                      {daysOfWeek.find(d => d.id === s.day_of_week)?.name}, {s.time} na sala {rooms.find(r => r.id === s.room_id)?.name} com {professionals.find(p => p.id === s.professional_id)?.name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        <span className="ml-2">Carregando dados...</span>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">{renderStep()}</div>
      <div className="flex justify-between items-center pt-4 border-t">
        <div>
          {step > 1 && (
            <Button variant="secondary" onClick={() => setStep(step - 1)}>
              <ArrowLeft size={16} className="mr-2" /> Voltar
            </Button>
          )}
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-sm text-gray-500">Passo {step} de 3</span>
          {step < 3 ? (
            <Button onClick={() => setStep(step + 1)} disabled={step === 1 && (!studentId || !planId)}>
              Avançar <ArrowRight size={16} className="ml-2" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={submitting}>
              {submitting && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
              Confirmar Matrícula
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnrollmentForm;
