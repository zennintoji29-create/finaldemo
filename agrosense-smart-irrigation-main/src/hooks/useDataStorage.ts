import { supabase } from '@/integrations/supabase/client';
import type { WeatherData } from '@/components/WeatherCard';

export const saveMoistureReading = async (moistureLevel: number, status: string) => {
  try {
    const { error } = await supabase
      .from('moisture_readings')
      .insert({
        moisture_level: moistureLevel,
        status,
        recorded_at: new Date().toISOString(),
      });

    if (error) {
      console.error('Failed to save moisture reading:', error);
    }
  } catch (err) {
    console.error('Error saving moisture reading:', err);
  }
};

export const saveWeatherReading = async (weather: WeatherData) => {
  try {
    const { error } = await supabase
      .from('weather_readings')
      .insert({
        temperature: weather.temperature,
        humidity: weather.humidity,
        precipitation_probability: weather.precipitationProbability,
        weather_description: weather.description,
        weather_icon: weather.icon,
        wind_speed: weather.windSpeed,
        recorded_at: new Date().toISOString(),
      });

    if (error) {
      console.error('Failed to save weather reading:', error);
    }
  } catch (err) {
    console.error('Error saving weather reading:', err);
  }
};
