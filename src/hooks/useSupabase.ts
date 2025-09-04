import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

// ... (useStudents, usePlans, useRooms, useProfessionals hooks remain the same)

export function useStudents() {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .order('name');
      
      if (error) throw error;
      setStudents(data || []);
    } catch (err) {
      console.error('Erro ao carregar alunos:', err);
      setError(err instanceof Error ? err.message : 'Erro ao carregar alunos');
    } finally {
      setLoading(false);
    }
  };

  const addStudent = async (studentData: any) => {
    try {
      // Get or create default studio
      let { data: studios } = await supabase.from('studios').select('id').limit(1);
      
      if (!studios || studios.length === 0) {
        // Create default studio if none exists
        const { data: newStudio } = await supabase
          .from('studios')
          .insert([{
            name: 'Meu Estúdio de Pilates',
            fantasy_name: 'Pilates Studio',
            address: 'Endereço do estúdio',
            phone: '(11) 99999-9999',
            email: 'contato@studio.com'
          }])
          .select()
          .single();
        studios = newStudio ? [newStudio] : [];
      }

      const studioId = studios[0]?.id;
      if (!studioId) throw new Error('Erro ao configurar estúdio');

      const { data, error } = await supabase
        .from('students')
        .insert([{ ...studentData, studio_id: studioId }])
        .select()
        .single();

      if (error) throw error;
      setStudents(prev => [...prev, data].sort((a, b) => a.name.localeCompare(b.name)));
      return data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao adicionar aluno');
    }
  };

  const updateStudent = async (id: string, studentData: any) => {
    try {
      const { data, error } = await supabase
        .from('students')
        .update(studentData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setStudents(prev => prev.map(student => student.id === id ? data : student).sort((a, b) => a.name.localeCompare(b.name)));
      return data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao atualizar aluno');
    }
  };

  const deleteStudent = async (id: string) => {
    try {
      const { error } = await supabase
        .from('students')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setStudents(prev => prev.filter(student => student.id !== id));
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao excluir aluno');
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return {
    students,
    loading,
    error,
    addStudent,
    updateStudent,
    deleteStudent,
    refetch: fetchStudents
  };
}

export function usePlans() {
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPlans = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error } = await supabase
        .from('plans')
        .select('*')
        .order('name');
      
      if (error) throw error;
      setPlans(data || []);
    } catch (err) {
      console.error('Erro ao carregar planos:', err);
      setError(err instanceof Error ? err.message : 'Erro ao carregar planos');
    } finally {
      setLoading(false);
    }
  };

  const addPlan = async (planData: any) => {
    try {
      let { data: studios } = await supabase.from('studios').select('id').limit(1);
      const studioId = studios?.[0]?.id;
      
      if (!studioId) throw new Error('Estúdio não encontrado');

      const { data, error } = await supabase
        .from('plans')
        .insert([{ ...planData, studio_id: studioId }])
        .select()
        .single();

      if (error) throw error;
      setPlans(prev => [...prev, data].sort((a, b) => a.name.localeCompare(b.name)));
      return data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao adicionar plano');
    }
  };

  const updatePlan = async (id: string, planData: any) => {
    try {
      const { data, error } = await supabase
        .from('plans')
        .update(planData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setPlans(prev => prev.map(plan => plan.id === id ? data : plan).sort((a, b) => a.name.localeCompare(b.name)));
      return data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao atualizar plano');
    }
  };

  const deletePlan = async (id: string) => {
    try {
      const { error } = await supabase
        .from('plans')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setPlans(prev => prev.filter(plan => plan.id !== id));
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao excluir plano');
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  return {
    plans,
    loading,
    error,
    addPlan,
    updatePlan,
    deletePlan,
    refetch: fetchPlans
  };
}

export function useStudio() {
  const [studio, setStudio] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrCreateStudio = useCallback(async () => {
    try {
      setLoading(true);
      let { data: studios, error } = await supabase
        .from('studios')
        .select('*')
        .limit(1);
      
      if (error) throw error;

      if (!studios || studios.length === 0) {
        const { data: newStudio, error: insertError } = await supabase
          .from('studios')
          .insert([{
            name: 'Meu Estúdio de Pilates',
            fantasy_name: 'Pilates Studio',
            address: 'Rua das Flores, 123 - Centro',
            phone: '(11) 99999-9999',
            email: 'contato@studio.com',
            cnpj: '00.000.000/0001-00'
          }])
          .select()
          .single();

        if (insertError) throw insertError;
        setStudio(newStudio);
      } else {
        setStudio(studios[0]);
      }
    } catch (err) {
      console.error('Erro ao carregar/criar estúdio:', err);
      setError(err instanceof Error ? err.message : 'Erro ao carregar estúdio');
    } finally {
      setLoading(false);
    }
  }, []);

  const updateStudio = async (studioData: any) => {
    if (!studio) throw new Error("Estúdio não carregado");
    try {
      const { data, error } = await supabase
        .from('studios')
        .update(studioData)
        .eq('id', studio.id)
        .select()
        .single();
      
      if (error) throw error;
      setStudio(data);
      return data;
    } catch(err) {
      console.error('Erro ao atualizar estúdio:', err);
      throw new Error(err instanceof Error ? err.message : 'Erro ao atualizar estúdio');
    }
  }

  useEffect(() => {
    fetchOrCreateStudio();
  }, [fetchOrCreateStudio]);

  return { studio, loading, error, updateStudio, refetch: fetchOrCreateStudio };
}

export function useRooms() {
  const [rooms, setRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error } = await supabase
        .from('rooms')
        .select('*')
        .order('name');
      
      if (error) throw error;
      setRooms(data || []);
    } catch (err) {
      console.error('Erro ao carregar salas:', err);
      setError(err instanceof Error ? err.message : 'Erro ao carregar salas');
    } finally {
      setLoading(false);
    }
  };

  const addRoom = async (roomData: any) => {
    try {
      let { data: studios } = await supabase.from('studios').select('id').limit(1);
      const studioId = studios?.[0]?.id;
      
      if (!studioId) throw new Error('Estúdio não encontrado');

      const { data, error } = await supabase
        .from('rooms')
        .insert([{ ...roomData, studio_id: studioId }])
        .select()
        .single();

      if (error) throw error;
      setRooms(prev => [...prev, data].sort((a, b) => a.name.localeCompare(b.name)));
      return data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao adicionar sala');
    }
  };

  const updateRoom = async (id: string, roomData: any) => {
    try {
      const { data, error } = await supabase
        .from('rooms')
        .update(roomData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setRooms(prev => prev.map(room => room.id === id ? data : room).sort((a, b) => a.name.localeCompare(b.name)));
      return data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao atualizar sala');
    }
  };

  const deleteRoom = async (id: string) => {
    try {
      const { error } = await supabase
        .from('rooms')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setRooms(prev => prev.filter(room => room.id !== id));
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao excluir sala');
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  return {
    rooms,
    loading,
    error,
    addRoom,
    updateRoom,
    deleteRoom,
    refetch: fetchRooms
  };
}

export function useProfessionals() {
  const [professionals, setProfessionals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfessionals = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error } = await supabase
        .from('professionals')
        .select('*')
        .order('name');
      
      if (error) throw error;
      setProfessionals(data || []);
    } catch (err) {
      console.error('Erro ao carregar profissionais:', err);
      setError(err instanceof Error ? err.message : 'Erro ao carregar profissionais');
    } finally {
      setLoading(false);
    }
  };

  const addProfessional = async (professionalData: any) => {
    try {
      let { data: studios } = await supabase.from('studios').select('id').limit(1);
      const studioId = studios?.[0]?.id;
      
      if (!studioId) throw new Error('Estúdio não encontrado');

      const { data, error } = await supabase
        .from('professionals')
        .insert([{ ...professionalData, studio_id: studioId }])
        .select()
        .single();

      if (error) throw error;
      setProfessionals(prev => [...prev, data].sort((a, b) => a.name.localeCompare(b.name)));
      return data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao adicionar profissional');
    }
  };

  const updateProfessional = async (id: string, professionalData: any) => {
    try {
      const { data, error } = await supabase
        .from('professionals')
        .update(professionalData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setProfessionals(prev => prev.map(prof => prof.id === id ? data : prof).sort((a, b) => a.name.localeCompare(b.name)));
      return data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao atualizar profissional');
    }
  };

  const deleteProfessional = async (id: string) => {
    try {
      const { error } = await supabase
        .from('professionals')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setProfessionals(prev => prev.filter(prof => prof.id !== id));
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao excluir profissional');
    }
  };

  useEffect(() => {
    fetchProfessionals();
  }, []);

  return {
    professionals,
    loading,
    error,
    addProfessional,
    updateProfessional,
    deleteProfessional,
    refetch: fetchProfessionals
  };
}

export function useOperatingHours() {
  const [operatingHours, setOperatingHours] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOperatingHours = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error } = await supabase
        .from('operating_hours')
        .select('*');
      
      if (error) throw error;
      setOperatingHours(data || []);
    } catch (err) {
      console.error('Erro ao carregar horários:', err);
      setError(err instanceof Error ? err.message : 'Erro ao carregar horários');
    } finally {
      setLoading(false);
    }
  }, []);

  const addOperatingHour = async (hourData: any) => {
    try {
      const { data, error } = await supabase
        .from('operating_hours')
        .insert([hourData])
        .select()
        .single();

      if (error) throw error;
      setOperatingHours(prev => [...prev, data]);
      return data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao adicionar horário');
    }
  };

  const deleteOperatingHour = async (id: string) => {
    try {
      const { error } = await supabase
        .from('operating_hours')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setOperatingHours(prev => prev.filter(hour => hour.id !== id));
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao excluir horário');
    }
  };

  useEffect(() => {
    fetchOperatingHours();
  }, [fetchOperatingHours]);

  return {
    operatingHours,
    loading,
    error,
    addOperatingHour,
    deleteOperatingHour,
    refetch: fetchOperatingHours
  };
}

export function useEnrollments() {
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEnrollments = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error } = await supabase
        .from('enrollments')
        .select(`
          *,
          students (id, name),
          plans (id, name),
          class_schedules (
            *,
            rooms!inner (id, name),
            professionals!inner (id, name)
          )
        `)
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error('Erro ao carregar matrículas:', error);
        throw error;
      }
      setEnrollments(data || []);
    } catch (err) {
      console.error('Erro ao carregar matrículas:', err);
      setError(err instanceof Error ? err.message : 'Erro ao carregar matrículas');
    } finally {
      setLoading(false);
    }
  }, []);

  const addEnrollment = async (enrollmentData: any, schedulesData: any[]) => {
    try {
      // Insert enrollment
      const { data: newEnrollment, error: enrollmentError } = await supabase
        .from('enrollments')
        .insert([enrollmentData])
        .select()
        .single();
      
      if (enrollmentError) throw enrollmentError;

      // Insert class schedules
      const schedulesToInsert = schedulesData.map(schedule => ({
        ...schedule,
        enrollment_id: newEnrollment.id,
      }));

      const { error: schedulesError } = await supabase
        .from('class_schedules')
        .insert(schedulesToInsert);

      if (schedulesError) {
        // Rollback enrollment insertion if schedules fail
        await supabase.from('enrollments').delete().eq('id', newEnrollment.id);
        throw schedulesError;
      }
      
      fetchEnrollments(); // Refetch all enrollments
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao criar matrícula');
    }
  };

  const updateEnrollmentStatus = async (id: string, status: 'active' | 'canceled') => {
    try {
      const { data, error } = await supabase
        .from('enrollments')
        .update({ status })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      
      // Re-fetch enrollments to get the updated data structure
      await fetchEnrollments();
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Erro ao atualizar status da matrícula');
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, [fetchEnrollments]);

  return {
    enrollments,
    loading,
    error,
    addEnrollment,
    updateEnrollmentStatus,
    refetch: fetchEnrollments
  };
}
