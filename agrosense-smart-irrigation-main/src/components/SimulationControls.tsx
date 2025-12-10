import { CloudRain, Sun, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';

interface SimulationControlsProps {
  onRain: () => void;
  onDry: () => void;
  onReset: () => void;
  isRaining: boolean;
  isDrying: boolean;
}

const SimulationControls = ({ 
  onRain, 
  onDry, 
  onReset, 
  isRaining, 
  isDrying 
}: SimulationControlsProps) => {
  return (
    <div 
      className="rounded-2xl bg-card shadow-card border border-border/50 p-6 animate-scale-in"
      style={{ animationDelay: '0.4s' }}
    >
      <h3 className="text-lg font-semibold font-display text-card-foreground mb-4">
        Weather Simulation
      </h3>
      <p className="text-sm text-muted-foreground mb-6">
        Simulate weather conditions to see how the system responds
      </p>
      
      <div className="flex flex-wrap gap-3">
        <Button
          variant="rain"
          onClick={onRain}
          disabled={isRaining}
          className="flex-1 min-w-[140px]"
        >
          <CloudRain className={`w-5 h-5 ${isRaining ? 'animate-pulse-soft' : ''}`} />
          {isRaining ? 'Raining...' : 'Simulate Rain'}
        </Button>
        
        <Button
          variant="sun"
          onClick={onDry}
          disabled={isDrying}
          className="flex-1 min-w-[140px]"
        >
          <Sun className={`w-5 h-5 ${isDrying ? 'animate-pulse-soft' : ''}`} />
          {isDrying ? 'Drying...' : 'Simulate Dry Spell'}
        </Button>
        
        <Button
          variant="outline"
          onClick={onReset}
          className="flex-1 min-w-[140px]"
        >
          <RefreshCw className="w-5 h-5" />
          Reset to Normal
        </Button>
      </div>
      
      {(isRaining || isDrying) && (
        <div className="mt-4 p-3 rounded-lg bg-muted/50 border border-border">
          <p className="text-sm text-muted-foreground text-center">
            {isRaining && '☔ Rain simulation active - moisture increasing'}
            {isDrying && '🌞 Dry spell simulation active - moisture decreasing'}
          </p>
        </div>
      )}
    </div>
  );
};

export default SimulationControls;
