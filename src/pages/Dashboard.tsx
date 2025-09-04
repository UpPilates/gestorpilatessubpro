import React, { useMemo } from 'react';
import { Users, Calendar, DollarSign, TrendingUp, Gift, Cake, Loader2 } from 'lucide-react';
import Card from '../components/UI/Card';
import { useStudents, usePlans, useStudio, useEnrollments } from '../hooks/useSupabase';

const Dashboard: React.FC = () => {
  const { students, loading: studentsLoading } = useStudents();
  const { plans, loading: plansLoading } = usePlans();
  const { studio, loading: studioLoading } = useStudio();
  const { enrollments, loading: enrollmentsLoading } = useEnrollments();
  
  const today = new Date();
  const todayDayOfWeek = today.getDay();
  
  // Students with birthdays today
  const birthdayStudents = students.filter(student => {
    const birthday = new Date(student.date_of_birth);
    return birthday.getUTCDate() === today.getUTCDate() && birthday.getUTCMonth() === today.getUTCMonth();
  });

  // Students with Pilates anniversary today
  const anniversaryStudents = students.filter(student => {
    const anniversary = new Date(student.pilates_anniversary);
    return anniversary.getUTCDate() === today.getUTCDate() && anniversary.getUTCMonth() === today.getUTCMonth();
  });

  // Students scheduled for today
  const todaySchedules = useMemo(() => {
    return enrollments
      .filter(e => e.status === 'active')
      .flatMap(e => 
        e.class_schedules
          .filter((s: any) => s.day_of_week === todayDayOfWeek)
          .map((s: any) => ({
            studentName: e.students.name,
            studentId: e.students.id,
            time: s.time,
            roomName: s.rooms?.name || 'Sala não encontrada',
          }))
      )
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [enrollments, todayDayOfWeek]);


  const stats = [
    {
      title: 'Total de Alunos',
      value: studentsLoading ? '...' : students.length,
      icon: Users,
      color: 'bg-blue-500',
      change: studentsLoading ? '...' : `${students.length} cadastrados`
    },
    {
      title: 'Aulas Hoje',
      value: enrollmentsLoading ? '...' : todaySchedules.length,
      icon: Calendar,
      color: 'bg-green-500',
      change: 'agendadas para hoje'
    },
    {
      title: 'Planos Ativos',
      value: plansLoading ? '...' : plans.length,
      icon: DollarSign,
      color: 'bg-yellow-500',
      change: plansLoading ? '...' : `${plans.length} disponíveis`
    },
    {
      title: 'Taxa de Frequência',
      value: 'N/A',
      icon: TrendingUp,
      color: 'bg-purple-500',
      change: 'Em breve'
    }
  ];

  const isLoading = studentsLoading || plansLoading || studioLoading || enrollmentsLoading;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">
          {studio ? `Bem-vindo ao ${studio.name}` : 'Visão geral do seu estúdio de Pilates'}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <div className="flex items-center">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.change}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <Card title="Aulas de Hoje">
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
              <span className="ml-2 text-gray-600">Carregando...</span>
            </div>
          ) : (
            <div className="space-y-3">
              {todaySchedules.length > 0 ? (
                todaySchedules.map((schedule, index) => (
                  <div key={`${schedule.studentId}-${index}`} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{schedule.studentName}</p>
                      <p className="text-sm text-gray-600">{`${schedule.time.substring(0, 5)} - ${schedule.roomName}`}</p>
                    </div>
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      Agendado
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Calendar className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p>Nenhuma aula agendada para hoje</p>
                </div>
              )}
            </div>
          )}
        </Card>

        {/* Special Dates */}
        <Card title="Datas Especiais">
          {studentsLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
              <span className="ml-2 text-gray-600">Carregando...</span>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Birthdays */}
              {birthdayStudents.length > 0 && (
                <div>
                  <div className="flex items-center mb-2">
                    <Cake className="h-5 w-5 text-pink-500 mr-2" />
                    <h4 className="font-medium text-gray-900">Aniversários Hoje</h4>
                  </div>
                  <div className="space-y-2">
                    {birthdayStudents.map(student => (
                      <div key={student.id} className="flex items-center p-2 bg-pink-50 rounded-lg">
                        <p className="text-sm text-gray-900">{student.name}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Pilates Anniversaries */}
              {anniversaryStudents.length > 0 && (
                <div>
                  <div className="flex items-center mb-2">
                    <Gift className="h-5 w-5 text-purple-500 mr-2" />
                    <h4 className="font-medium text-gray-900">Aniversário do Pilates</h4>
                  </div>
                  <div className="space-y-2">
                    {anniversaryStudents.map(student => (
                      <div key={student.id} className="flex items-center p-2 bg-purple-50 rounded-lg">
                        <p className="text-sm text-gray-900">{student.name}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {birthdayStudents.length === 0 && anniversaryStudents.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Gift className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p>Nenhuma data especial hoje</p>
                </div>
              )}
            </div>
          )}
        </Card>
      </div>

      {/* Quick Actions */}
      <Card title="Ações Rápidas">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-left">
            <Users className="h-8 w-8 text-blue-600 mb-2" />
            <p className="font-medium text-gray-900">Novo Aluno</p>
            <p className="text-sm text-gray-600">Cadastrar aluno</p>
          </button>
          <button className="p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-left">
            <Calendar className="h-8 w-8 text-green-600 mb-2" />
            <p className="font-medium text-gray-900">Nova Matrícula</p>
            <p className="text-sm text-gray-600">Matricular aluno</p>
          </button>
          <button className="p-4 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors text-left">
            <DollarSign className="h-8 w-8 text-yellow-600 mb-2" />
            <p className="font-medium text-gray-900">Receber Pagamento</p>
            <p className="text-sm text-gray-600">Registrar pagamento</p>
          </button>
          <button className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors text-left">
            <TrendingUp className="h-8 w-8 text-purple-600 mb-2" />
            <p className="font-medium text-gray-900">Relatórios</p>
            <p className="text-sm text-gray-600">Ver relatórios</p>
          </button>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
