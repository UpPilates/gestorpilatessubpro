/*
          # [Operation Name]
          Add Studio Configuration Fields and Operating Hours Policies

          ## Query Description: 
          This operation enhances the `studios` table by adding `fantasy_name` and `cnpj` columns to store more detailed business information. It also configures Row Level Security (RLS) for the `operating_hours` table to ensure that only authenticated users can manage schedules. This change is safe and does not risk existing data.
          
          ## Metadata:
          - Schema-Category: "Structural"
          - Impact-Level: "Low"
          - Requires-Backup: false
          - Reversible: true
          
          ## Structure Details:
          - `studios` table: Adds `fantasy_name` (TEXT) and `cnpj` (TEXT).
          - `operating_hours` table: Enables RLS and adds policies for SELECT, INSERT, UPDATE, DELETE.
          
          ## Security Implications:
          - RLS Status: Enabled on `operating_hours`.
          - Policy Changes: Yes, new policies are created for `operating_hours`.
          - Auth Requirements: Users must be authenticated to interact with `operating_hours`.
          
          ## Performance Impact:
          - Indexes: None added or removed.
          - Triggers: None added or removed.
          - Estimated Impact: Negligible performance impact.
          */

-- Add new columns to studios table
ALTER TABLE public.studios
ADD COLUMN IF NOT EXISTS fantasy_name TEXT,
ADD COLUMN IF NOT EXISTS cnpj TEXT;

-- Enable RLS for operating_hours
ALTER TABLE public.operating_hours ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist to avoid conflicts
DROP POLICY IF EXISTS "Allow authenticated users to view operating hours" ON public.operating_hours;
DROP POLICY IF EXISTS "Allow authenticated users to insert operating hours" ON public.operating_hours;
DROP POLICY IF EXISTS "Allow authenticated users to update operating hours" ON public.operating_hours;
DROP POLICY IF EXISTS "Allow authenticated users to delete operating hours" ON public.operating_hours;

-- Create policies for operating_hours
CREATE POLICY "Allow authenticated users to view operating hours"
ON public.operating_hours
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Allow authenticated users to insert operating hours"
ON public.operating_hours
FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update operating hours"
ON public.operating_hours
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "Allow authenticated users to delete operating hours"
ON public.operating_hours
FOR DELETE
TO authenticated
USING (true);
