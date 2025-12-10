import { ArrowRight, Clock, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { IrrigationAdvice } from '@/simulation/moistureSimulator';

interface RecommendationBoxProps {
  advice: IrrigationAdvice;
}

const RecommendationBox = ({ advice }: RecommendationBoxProps) => {
  const getActionColor = () => {
    switch (advice.status) {
      case 'low':
        return 'bg-destructive text-destructive-foreground';
      case 'optimal':
        return 'bg-success text-success-foreground';
      case 'wet':
        return 'bg-warning text-warning-foreground';
    }
  };

  const getTimeEstimate = () => {
    switch (advice.status) {
      case 'low':
        return '20-30 min irrigation';
      case 'optimal':
        return 'Next check in 1 hour';
      case 'wet':
        return 'Wait 2-3 hours';
    }
  };

  return (
    <div 
      className="rounded-2xl bg-card shadow-card border border-border/50 p-6 animate-scale-in"
      style={{ animationDelay: '0.2s' }}
    >
      <div className="flex items-center gap-2 mb-4">
        <Zap className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold font-display text-card-foreground">
          Smart Recommendation
        </h3>
      </div>
      
      <div className={cn(
        "rounded-xl p-4 mb-4",
        getActionColor()
      )}>
        <div className="flex items-center gap-3">
          <ArrowRight className="w-5 h-5 flex-shrink-0" />
          <span className="font-semibold">{advice.action}</span>
        </div>
      </div>
      
      <div className="flex items-center gap-2 text-muted-foreground">
        <Clock className="w-4 h-4" />
        <span className="text-sm">{getTimeEstimate()}</span>
      </div>
      
      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-sm text-muted-foreground">
          {advice.status === 'low' && 
            "Immediate action recommended to prevent crop stress and maintain optimal growing conditions."
          }
          {advice.status === 'optimal' && 
            "Your irrigation system is performing excellently. Continue monitoring for any changes."
          }
          {advice.status === 'wet' && 
            "Over-watering can lead to root rot. Allow soil to dry naturally before next irrigation cycle."
          }
        </p>
        
        {advice.weatherAdjusted && advice.weatherNote && (
          <div className="mt-3 p-2 rounded-lg bg-primary/10 border border-primary/20">
            <p className="text-xs text-primary flex items-center gap-1">
              <span>🌤️</span> Weather insight: {advice.weatherNote}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecommendationBox;
