import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseKey);

// Database types
export interface Database {
  public: {
    Tables: {
      studios: {
        Row: {
          id: string;
          name: string;
          fantasy_name: string | null;
          cnpj: string | null;
          address: string | null;
          phone: string | null;
          email: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['studios']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['studios']['Insert']>;
      };
      students: {
        Row: {
          id: string;
          studio_id: string;
          name: string;
          date_of_birth: string;
          phone: string;
          email: string | null;
          pilates_anniversary: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['students']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['students']['Insert']>;
      };
      plans: {
        Row: {
          id: string;
          studio_id: string;
          name: string;
          duration_days: number;
          price: number;
          description: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['plans']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['plans']['Insert']>;
      };
      rooms: {
        Row: {
          id: string;
          studio_id: string;
          name: string;
          capacity: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['rooms']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['rooms']['Insert']>;
      };
      professionals: {
        Row: {
          id: string;
          studio_id: string;
          name: string;
          phone: string | null;
          email: string | null;
          specialty: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['professionals']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['professionals']['Insert']>;
      };
      operating_hours: {
        Row: {
            id: string;
            room_id: string;
            day_of_week: number;
            start_time: string;
            end_time: string;
            created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['operating_hours']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['operating_hours']['Insert']>;
      };
      enrollments: {
        Row: {
          id: string;
          student_id: string;
          plan_id: string;
          start_date: string;
          end_date: string;
          status: 'active' | 'canceled';
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['enrollments']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['enrollments']['Insert']>;
      };
      class_schedules: {
        Row: {
          id: string;
          enrollment_id: string;
          room_id: string;
          professional_id: string;
          day_of_week: number;
          time: string;
        };
        Insert: Omit<Database['public']['Tables']['class_schedules']['Row'], 'id'>;
        Update: Partial<Database['public']['Tables']['class_schedules']['Insert']>;
      };
    };
  };
}
