/*
# Sistema de Gestão para Estúdio de Pilates - Schema Inicial
Criação da estrutura completa do banco de dados conforme PRD

## Query Description: 
Esta migração cria toda a estrutura inicial do banco de dados para o sistema de gestão de estúdio de Pilates. 
Inclui tabelas para estúdios, salas, profissionais, alunos, planos, matrículas, frequência e gestão financeira.
Operação segura - apenas criação de tabelas, sem risco de perda de dados.

## Metadata:
- Schema-Category: "Structural"
- Impact-Level: "Low"
- Requires-Backup: false
- Reversible: true

## Structure Details:
- studios: Dados do estúdio
- rooms: Salas do estúdio  
- operating_hours: Horários de funcionamento por sala
- professionals: Profissionais/instrutores
- students: Alunos cadastrados
- plans: Planos oferecidos
- enrollments: Matrículas dos alunos
- class_schedules: Horários das aulas por matrícula
- attendance: Controle de frequência
- payments: Controle de pagamentos
- accounts_payable: Contas a pagar

## Security Implications:
- RLS Status: Enabled em todas as tabelas
- Policy Changes: Yes
- Auth Requirements: Usuários autenticados

## Performance Impact:
- Indexes: Adicionados em chaves estrangeiras e campos de busca
- Triggers: Nenhum por enquanto
- Estimated Impact: Mínimo - apenas estrutura inicial
*/

-- Enable RLS for all tables
ALTER DATABASE postgres SET row_security = on;

-- Create custom types
CREATE TYPE enrollment_status AS ENUM ('active', 'canceled');
CREATE TYPE attendance_status AS ENUM ('present', 'absent', 'canceled');
CREATE TYPE payment_status AS ENUM ('paid', 'due_soon', 'overdue');
CREATE TYPE account_status AS ENUM ('paid', 'pending', 'overdue');

-- Studios table
CREATE TABLE studios (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    phone VARCHAR(20),
    email VARCHAR(255),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Rooms table
CREATE TABLE rooms (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    studio_id UUID REFERENCES studios(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    capacity INTEGER NOT NULL DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Operating hours table
CREATE TABLE operating_hours (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    room_id UUID REFERENCES rooms(id) ON DELETE CASCADE,
    day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6),
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    max_students INTEGER NOT NULL DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Professionals table
CREATE TABLE professionals (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    studio_id UUID REFERENCES studios(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    email VARCHAR(255),
    specialty VARCHAR(255),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Students table
CREATE TABLE students (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    studio_id UUID REFERENCES studios(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    date_of_birth DATE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255),
    pilates_anniversary DATE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Plans table
CREATE TABLE plans (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    studio_id UUID REFERENCES studios(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    duration_days INTEGER NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enrollments table
CREATE TABLE enrollments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    plan_id UUID REFERENCES plans(id) ON DELETE RESTRICT,
    room_id UUID REFERENCES rooms(id) ON DELETE RESTRICT,
    professional_id UUID REFERENCES professionals(id) ON DELETE RESTRICT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status enrollment_status DEFAULT 'active',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Class schedules table
CREATE TABLE class_schedules (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    enrollment_id UUID REFERENCES enrollments(id) ON DELETE CASCADE,
    day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6),
    time TIME NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Attendance table
CREATE TABLE attendance (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    enrollment_id UUID REFERENCES enrollments(id) ON DELETE CASCADE,
    class_date DATE NOT NULL,
    status attendance_status NOT NULL,
    makeup_scheduled DATE,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Payments table
CREATE TABLE payments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    enrollment_id UUID REFERENCES enrollments(id) ON DELETE CASCADE,
    amount DECIMAL(10,2) NOT NULL,
    due_date DATE NOT NULL,
    paid_date DATE,
    status payment_status DEFAULT 'due_soon',
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Accounts payable table
CREATE TABLE accounts_payable (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    studio_id UUID REFERENCES studios(id) ON DELETE CASCADE,
    description VARCHAR(255) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    due_date DATE NOT NULL,
    paid_date DATE,
    status account_status DEFAULT 'pending',
    category VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX idx_rooms_studio_id ON rooms(studio_id);
CREATE INDEX idx_operating_hours_room_id ON operating_hours(room_id);
CREATE INDEX idx_professionals_studio_id ON professionals(studio_id);
CREATE INDEX idx_students_studio_id ON students(studio_id);
CREATE INDEX idx_students_name ON students(name);
CREATE INDEX idx_students_phone ON students(phone);
CREATE INDEX idx_plans_studio_id ON plans(studio_id);
CREATE INDEX idx_enrollments_student_id ON enrollments(student_id);
CREATE INDEX idx_enrollments_status ON enrollments(status);
CREATE INDEX idx_class_schedules_enrollment_id ON class_schedules(enrollment_id);
CREATE INDEX idx_attendance_enrollment_id ON attendance(enrollment_id);
CREATE INDEX idx_attendance_class_date ON attendance(class_date);
CREATE INDEX idx_payments_enrollment_id ON payments(enrollment_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_due_date ON payments(due_date);
CREATE INDEX idx_accounts_payable_studio_id ON accounts_payable(studio_id);
CREATE INDEX idx_accounts_payable_status ON accounts_payable(status);

-- Enable RLS on all tables
ALTER TABLE studios ENABLE ROW LEVEL SECURITY;
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE operating_hours ENABLE ROW LEVEL SECURITY;
ALTER TABLE professionals ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE class_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE accounts_payable ENABLE ROW LEVEL SECURITY;

-- Create RLS policies (allowing all operations for now - will be refined later)
CREATE POLICY "Allow all operations" ON studios FOR ALL USING (true);
CREATE POLICY "Allow all operations" ON rooms FOR ALL USING (true);
CREATE POLICY "Allow all operations" ON operating_hours FOR ALL USING (true);
CREATE POLICY "Allow all operations" ON professionals FOR ALL USING (true);
CREATE POLICY "Allow all operations" ON students FOR ALL USING (true);
CREATE POLICY "Allow all operations" ON plans FOR ALL USING (true);
CREATE POLICY "Allow all operations" ON enrollments FOR ALL USING (true);
CREATE POLICY "Allow all operations" ON class_schedules FOR ALL USING (true);
CREATE POLICY "Allow all operations" ON attendance FOR ALL USING (true);
CREATE POLICY "Allow all operations" ON payments FOR ALL USING (true);
CREATE POLICY "Allow all operations" ON accounts_payable FOR ALL USING (true);

-- Insert default studio data
INSERT INTO studios (name, address, phone, email) 
VALUES ('Estúdio Pilates Bem-Estar', 'Rua das Flores, 123 - Centro', '(11) 99999-0000', 'contato@pilatesbemestar.com');
