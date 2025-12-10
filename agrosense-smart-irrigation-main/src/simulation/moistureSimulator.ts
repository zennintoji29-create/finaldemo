export interface MoistureReading {
  timestamp: Date;
  value: number;
}

export interface WeatherContext {
  precipitationProbability: number;
  humidity: number;
  temperature: number;
}

export interface IrrigationAdvice {
  status: 'low' | 'optimal' | 'wet';
  icon: string;
  message: string;
  action: string;
  color: string;
  weatherAdjusted?: boolean;
  weatherNote?: string;
}

export const getIrrigationAdvice = (
  moisture: number, 
  weather?: WeatherContext | null
): IrrigationAdvice => {
  let advice: IrrigationAdvice;
  
  if (moisture < 30) {
    advice = {
      status: 'low',
      icon: '🚨',
      message: 'Low Moisture Detected',
      action: 'Irrigate for 20–30 minutes',
      color: 'destructive',
    };
  } else if (moisture <= 55) {
    advice = {
      status: 'optimal',
      icon: '🌿',
      message: 'Optimal Moisture Level',
      action: 'No irrigation needed',
      color: 'success',
    };
  } else {
    advice = {
      status: 'wet',
      icon: '💧',
      message: 'Soil Too Wet',
      action: 'Stop irrigation immediately',
      color: 'warning',
    };
  }

  // Adjust recommendation based on weather forecast
  if (weather) {
    const { precipitationProbability, humidity, temperature } = weather;
    
    // If rain is expected and soil is low, reduce irrigation
    if (advice.status === 'low' && precipitationProbability > 60) {
      advice.action = 'Light irrigation (10–15 min) — rain expected';
      advice.weatherAdjusted = true;
      advice.weatherNote = `${precipitationProbability}% chance of rain — reduced irrigation recommended`;
    }
    
    // If rain is very likely, delay irrigation even for low moisture
    if (advice.status === 'low' && precipitationProbability > 80) {
      advice.action = 'Delay irrigation — heavy rain imminent';
      advice.weatherAdjusted = true;
      advice.weatherNote = 'Heavy rain expected soon — natural watering anticipated';
    }
    
    // If high humidity and optimal soil, extend check time
    if (advice.status === 'optimal' && humidity > 70) {
      advice.weatherNote = 'High humidity will slow evaporation';
      advice.weatherAdjusted = true;
    }
    
    // High temperature increases evaporation - warn about more frequent checks
    if (temperature > 35 && advice.status === 'optimal') {
      advice.weatherNote = 'High temperature — monitor more frequently';
      advice.weatherAdjusted = true;
    }
    
    // If wet soil and no rain expected, drainage will happen naturally
    if (advice.status === 'wet' && precipitationProbability < 20) {
      advice.weatherNote = 'Clear weather ahead — soil will dry naturally';
      advice.weatherAdjusted = true;
    }
  }

  return advice;
};

export const generateRandomMoistureChange = (
  currentValue: number,
  trend: 'normal' | 'rain' | 'dry' = 'normal'
): number => {
  let change: number;
  
  switch (trend) {
    case 'rain':
      // Rain increases moisture by 5-15%
      change = Math.random() * 10 + 5;
      break;
    case 'dry':
      // Dry spell decreases moisture by 5-15%
      change = -(Math.random() * 10 + 5);
      break;
    default:
      // Normal fluctuation: -3% to +3%
      change = (Math.random() - 0.5) * 6;
  }
  
  // Calculate new value and clamp between 10 and 90
  const newValue = Math.max(10, Math.min(90, currentValue + change));
  
  return Math.round(newValue * 10) / 10;
};

export const formatTimestamp = (date: Date): string => {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};
