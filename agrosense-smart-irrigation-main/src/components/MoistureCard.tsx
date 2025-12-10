import { Droplets } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MoistureCardProps {
  moisture: number;
}

const MoistureCard = ({ moisture }: MoistureCardProps) => {
  const getColorClass = () => {
    if (moisture < 30) return 'text-destructive';
    if (moisture <= 55) return 'text-success';
    return 'text-warning';
  };

  const getBackgroundClass = () => {
    if (moisture < 30) return 'from-destructive/20 to-destructive/5';
    if (moisture <= 55) return 'from-success/20 to-success/5';
    return 'from-warning/20 to-warning/5';
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-card shadow-card border border-border/50 p-6 animate-scale-in">
      {/* Background gradient */}
      <div className={cn(
        "absolute inset-0 bg-gradient-to-br opacity-50",
        getBackgroundClass()
      )} />
      
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center",
              moisture < 30 ? 'bg-destructive/20' : 
              moisture <= 55 ? 'bg-success/20' : 
              'bg-warning/20'
            )}>
              <Droplets className={cn("w-6 h-6", getColorClass())} />
            </div>
            <div>
              <h3 className="text-lg font-semibold font-display text-card-foreground">Soil Moisture</h3>
              <p className="text-sm text-muted-foreground">Real-time reading</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={cn("w-2 h-2 rounded-full animate-pulse-soft", 
              moisture < 30 ? 'bg-destructive' : 
              moisture <= 55 ? 'bg-success' : 
              'bg-warning'
            )} />
            <span className="text-xs text-muted-foreground">Live</span>
          </div>
        </div>
        
        <div className="flex items-end gap-2 mb-4">
          <span className={cn("text-5xl font-bold font-display", getColorClass())}>
            {moisture.toFixed(1)}
          </span>
          <span className="text-2xl text-muted-foreground mb-1">%</span>
        </div>
        
        {/* Progress bar */}
        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <div 
            className={cn(
              "h-full rounded-full transition-all duration-500 ease-out",
              moisture < 30 ? 'bg-destructive' : 
              moisture <= 55 ? 'bg-success' : 
              'bg-warning'
            )}
            style={{ width: `${moisture}%` }}
          />
        </div>
        
        {/* Scale markers */}
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>0%</span>
          <span className="text-destructive">30%</span>
          <span className="text-success">55%</span>
          <span>100%</span>
        </div>
      </div>
    </div>
  );
};

export default MoistureCard;
