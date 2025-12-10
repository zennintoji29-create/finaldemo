import { AlertTriangle, CheckCircle2, Droplets } from 'lucide-react';
import { cn } from '@/lib/utils';
import { IrrigationAdvice } from '@/simulation/moistureSimulator';

interface StatusBoxProps {
  advice: IrrigationAdvice;
}

const StatusBox = ({ advice }: StatusBoxProps) => {
  const getIcon = () => {
    switch (advice.status) {
      case 'low':
        return <AlertTriangle className="w-8 h-8" />;
      case 'optimal':
        return <CheckCircle2 className="w-8 h-8" />;
      case 'wet':
        return <Droplets className="w-8 h-8" />;
    }
  };

  const getStyles = () => {
    switch (advice.status) {
      case 'low':
        return {
          bg: 'bg-destructive/10',
          border: 'border-destructive/30',
          iconBg: 'bg-destructive/20',
          text: 'text-destructive',
        };
      case 'optimal':
        return {
          bg: 'bg-success/10',
          border: 'border-success/30',
          iconBg: 'bg-success/20',
          text: 'text-success',
        };
      case 'wet':
        return {
          bg: 'bg-warning/10',
          border: 'border-warning/30',
          iconBg: 'bg-warning/20',
          text: 'text-warning',
        };
    }
  };

  const styles = getStyles();

  return (
    <div 
      className={cn(
        "rounded-2xl border-2 p-6 transition-all duration-500 animate-scale-in",
        styles.bg,
        styles.border
      )}
      style={{ animationDelay: '0.1s' }}
    >
      <div className="flex items-start gap-4">
        <div className={cn(
          "w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0",
          styles.iconBg,
          styles.text
        )}>
          {getIcon()}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">{advice.icon}</span>
            <h3 className={cn("text-xl font-bold font-display", styles.text)}>
              {advice.message}
            </h3>
          </div>
          
          <p className="text-muted-foreground">
            Current system status indicates {advice.status === 'optimal' ? 'healthy' : 'action required'} moisture levels
          </p>
        </div>
      </div>
    </div>
  );
};

export default StatusBox;
