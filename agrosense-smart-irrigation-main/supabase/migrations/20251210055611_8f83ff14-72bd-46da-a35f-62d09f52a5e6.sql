-- Create table for moisture readings
CREATE TABLE public.moisture_readings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  moisture_level NUMERIC NOT NULL CHECK (moisture_level >= 0 AND moisture_level <= 100),
  status TEXT NOT NULL,
  recorded_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table for weather readings
CREATE TABLE public.weather_readings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  temperature NUMERIC NOT NULL,
  humidity NUMERIC,
  precipitation_probability NUMERIC,
  weather_description TEXT,
  weather_icon TEXT,
  wind_speed NUMERIC,
  latitude NUMERIC,
  longitude NUMERIC,
  location_name TEXT,
  recorded_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.moisture_readings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weather_readings ENABLE ROW LEVEL SECURITY;

-- Allow public read access for historical data display
CREATE POLICY "Anyone can view moisture readings"
ON public.moisture_readings FOR SELECT
USING (true);

CREATE POLICY "Anyone can view weather readings"
ON public.weather_readings FOR SELECT
USING (true);

-- Allow public insert for simulation/sensor data (demo purposes)
CREATE POLICY "Anyone can insert moisture readings"
ON public.moisture_readings FOR INSERT
WITH CHECK (true);

CREATE POLICY "Anyone can insert weather readings"
ON public.weather_readings FOR INSERT
WITH CHECK (true);

-- Create indexes for efficient querying by date
CREATE INDEX idx_moisture_readings_recorded_at ON public.moisture_readings(recorded_at DESC);
CREATE INDEX idx_weather_readings_recorded_at ON public.weather_readings(recorded_at DESC);

-- Enable realtime for live updates
ALTER PUBLICATION supabase_realtime ADD TABLE public.moisture_readings;
ALTER PUBLICATION supabase_realtime ADD TABLE public.weather_readings;