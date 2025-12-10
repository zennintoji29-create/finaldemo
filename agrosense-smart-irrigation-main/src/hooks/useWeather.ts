import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { WeatherData } from '@/components/WeatherCard';

const WEATHER_REFRESH_INTERVAL = 300000; // 5 minutes

export const useWeather = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = useCallback(async (latitude?: number, longitude?: number) => {
    try {
      setIsLoading(true);
      setError(null);
      
      console.log('Fetching weather data...');
      
      const { data, error: fnError } = await supabase.functions.invoke('get-weather', {
        body: { latitude, longitude },
      });

      if (fnError) {
        console.error('Weather function error:', fnError);
        throw fnError;
      }

      console.log('Weather data received:', data);
      setWeather(data);
    } catch (err) {
      console.error('Failed to fetch weather:', err);
      setError('Unable to load weather data');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Get user's location and fetch weather
  const fetchWithGeolocation = useCallback(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeather(position.coords.latitude, position.coords.longitude);
        },
        (err) => {
          console.log('Geolocation error, using default location:', err.message);
          fetchWeather(); // Use default location
        },
        { timeout: 5000 }
      );
    } else {
      fetchWeather(); // Use default location
    }
  }, [fetchWeather]);

  useEffect(() => {
    fetchWithGeolocation();
    
    // Refresh weather every 5 minutes
    const interval = setInterval(fetchWithGeolocation, WEATHER_REFRESH_INTERVAL);
    
    return () => clearInterval(interval);
  }, [fetchWithGeolocation]);

  return { weather, isLoading, error, refetch: fetchWithGeolocation };
};

export default useWeather;