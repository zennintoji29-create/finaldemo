import { Cloud, Droplets, Wind, Thermometer, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface WeatherData {
  temperature: number;
  humidity: number;
  precipitation: number;
  precipitationProbability: number;
  weatherCode: number;
  windSpeed: number;
  description: string;
  icon: string;
}

interface WeatherCardProps {
  weather: WeatherData | null;
  isLoading: boolean;
  error: string | null;
}

const WeatherCard = ({ weather, isLoading, error }: WeatherCardProps) => {
  if (isLoading) {
    return (
      <div className="rounded-2xl bg-card shadow-card border border-border/50 p-6 animate-fade-in">
        <div className="flex items-center justify-center h-32">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div className="rounded-2xl bg-card shadow-card border border-border/50 p-6 animate-fade-in">
        <div className="flex items-center gap-2 mb-4">
          <Cloud className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold font-display text-card-foreground">
            Weather Data
          </h3>
        </div>
        <p className="text-muted-foreground text-sm">
          {error || 'Unable to load weather data'}
        </p>
      </div>
    );
  }

  const getRainWarning = () => {
    if (weather.precipitationProbability > 70) {
      return { message: 'Heavy rain expected - delay irrigation', color: 'text-warning' };
    } else if (weather.precipitationProbability > 40) {
      return { message: 'Rain likely - reduce irrigation', color: 'text-success' };
    } else if (weather.precipitationProbability > 20) {
      return { message: 'Slight chance of rain', color: 'text-muted-foreground' };
    }
    return null;
  };

  const rainWarning = getRainWarning();

  return (
    <div 
      className="rounded-2xl bg-card shadow-card border border-border/50 p-6 animate-scale-in"
      style={{ animationDelay: '0.3s' }}
    >
      <div className="flex items-center gap-2 mb-4">
        <Cloud className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold font-display text-card-foreground">
          Weather Conditions
        </h3>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <span className="text-4xl">{weather.icon}</span>
        <div>
          <p className="text-3xl font-bold text-foreground">{weather.temperature}°C</p>
          <p className="text-sm text-muted-foreground">{weather.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="flex flex-col items-center p-2 rounded-lg bg-muted/50">
          <Droplets className="w-4 h-4 text-primary mb-1" />
          <span className="text-xs text-muted-foreground">Humidity</span>
          <span className="font-semibold text-foreground">{weather.humidity}%</span>
        </div>
        <div className="flex flex-col items-center p-2 rounded-lg bg-muted/50">
          <Cloud className="w-4 h-4 text-primary mb-1" />
          <span className="text-xs text-muted-foreground">Rain Prob.</span>
          <span className="font-semibold text-foreground">{weather.precipitationProbability}%</span>
        </div>
        <div className="flex flex-col items-center p-2 rounded-lg bg-muted/50">
          <Wind className="w-4 h-4 text-primary mb-1" />
          <span className="text-xs text-muted-foreground">Wind</span>
          <span className="font-semibold text-foreground">{weather.windSpeed} km/h</span>
        </div>
      </div>

      {rainWarning && (
        <div className={cn(
          "p-3 rounded-lg bg-muted/50 border border-border",
          rainWarning.color
        )}>
          <p className="text-sm font-medium">🌧️ {rainWarning.message}</p>
        </div>
      )}
    </div>
  );
};

export default WeatherCard;