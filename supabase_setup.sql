-- Youth Labour Day 2027 - Supabase SQL Setup

-- 1. Create the attendees table
CREATE TABLE IF NOT EXISTS public.attendees (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    mobile_number TEXT NOT NULL,
    rsvp_status TEXT DEFAULT 'Confirmed' NOT NULL,
    event_name TEXT DEFAULT 'Youth Labour Day 2027' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create the capacity check function (Hard limit: 1000)
CREATE OR REPLACE FUNCTION check_event_capacity()
RETURNS TRIGGER AS $$
BEGIN
    IF (SELECT count(*) FROM public.attendees WHERE event_name = 'Youth Labour Day 2027') >= 1000 THEN
        RAISE EXCEPTION 'Event capacity reached. No more sign-ups allowed.';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 3. Apply the capacity trigger
DROP TRIGGER IF EXISTS enforce_capacity_limit ON public.attendees;
CREATE TRIGGER enforce_capacity_limit
BEFORE INSERT ON public.attendees
FOR EACH ROW
EXECUTE FUNCTION check_event_capacity();

-- 4. CREATE A VIEW for your Organizer Dashboard
CREATE OR REPLACE VIEW public.dashboard_stats AS
SELECT 
    count(*) as total_rsvp,
    (1000 - count(*)) as remaining_capacity,
    'Youth Labour Day 2027' as event
FROM public.attendees;

-- 5. Security & Access Policies
ALTER TABLE public.attendees ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public RSVP" ON public.attendees
FOR INSERT WITH CHECK (true);

CREATE POLICY "Admin Dashboard View" ON public.attendees
FOR SELECT TO authenticated USING (true);
