import { useState, useEffect, useCallback, useRef } from 'react';
import MoistureCard from './MoistureCard';
import StatusBox from './StatusBox';
import RecommendationBox from './RecommendationBox';
import MoistureChart from './MoistureChart';
import SimulationControls from './SimulationControls';
import WeatherCard from './WeatherCard';
import useWeather from '@/hooks/useWeather';
import { saveMoistureReading, saveWeatherReading } from '@/hooks/useDataStorage';
import { 
  MoistureReading, 
  getIrrigationAdvice, 
  generateRandomMoistureChange 
} from '@/simulation/moistureSimulator';

const MAX_DATA_POINTS = 20;
const UPDATE_INTERVAL = 3000; // 3 seconds
const SIMULATION_DURATION = 5000; // 5 seconds
const SAVE_INTERVAL = 30000; // Save to DB every 30 seconds

const Dashboard = () => {
  const [moisture, setMoisture] = useState(45);
  const [moistureHistory, setMoistureHistory] = useState<MoistureReading[]>([]);
  const [simulationMode, setSimulationMode] = useState<'normal' | 'rain' | 'dry'>('normal');
  const { weather, isLoading: weatherLoading, error: weatherError } = useWeather();
  const lastSaveRef = useRef<number>(0);

  const addReading = useCallback((value: number) => {
    const newReading: MoistureReading = {
      timestamp: new Date(),
      value,
    };

    setMoistureHistory((prev) => {
      const updated = [...prev, newReading];
      return updated.slice(-MAX_DATA_POINTS);
    });
  }, []);

  // Initialize with some historical data
  useEffect(() => {
    const initialData: MoistureReading[] = [];
    let value = 45;
    const now = Date.now();

    for (let i = 10; i >= 0; i--) {
      value = generateRandomMoistureChange(value, 'normal');
      initialData.push({
        timestamp: new Date(now - i * UPDATE_INTERVAL),
        value,
      });
    }

    setMoistureHistory(initialData);
    setMoisture(value);
  }, []);

  // Save weather data when it changes
  useEffect(() => {
    if (weather) {
      saveWeatherReading(weather);
    }
  }, [weather]);

  // Live update simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setMoisture((prev) => {
        const newValue = generateRandomMoistureChange(prev, simulationMode);
        addReading(newValue);
        
        // Save to database periodically
        const now = Date.now();
        if (now - lastSaveRef.current >= SAVE_INTERVAL) {
          const status = newValue < 30 ? 'alert' : newValue > 55 ? 'wet' : 'normal';
          saveMoistureReading(newValue, status);
          lastSaveRef.current = now;
        }
        
        return newValue;
      });
    }, UPDATE_INTERVAL);

    return () => clearInterval(interval);
  }, [simulationMode, addReading]);

  const handleRainSimulation = () => {
    setSimulationMode('rain');
    setTimeout(() => setSimulationMode('normal'), SIMULATION_DURATION);
  };

  const handleDrySimulation = () => {
    setSimulationMode('dry');
    setTimeout(() => setSimulationMode('normal'), SIMULATION_DURATION);
  };

  const handleReset = () => {
    setSimulationMode('normal');
  };

  // Build weather context for advice
  const weatherContext = weather ? {
    precipitationProbability: weather.precipitationProbability,
    humidity: weather.humidity,
    temperature: weather.temperature,
  } : null;

  const advice = getIrrigationAdvice(moisture, weatherContext);

  return (
    <section id="dashboard" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
            Live Monitoring Dashboard
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-time soil moisture tracking with weather-integrated irrigation recommendations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <MoistureCard moisture={moisture} />
          <WeatherCard weather={weather} isLoading={weatherLoading} error={weatherError} />
          <div className="md:col-span-2">
            <StatusBox advice={advice} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <RecommendationBox advice={advice} />
          <div className="lg:col-span-2">
            <MoistureChart data={moistureHistory} />
          </div>
        </div>

        <SimulationControls
          onRain={handleRainSimulation}
          onDry={handleDrySimulation}
          onReset={handleReset}
          isRaining={simulationMode === 'rain'}
          isDrying={simulationMode === 'dry'}
        />
      </div>
    </section>
  );
};

export default Dashboard;
