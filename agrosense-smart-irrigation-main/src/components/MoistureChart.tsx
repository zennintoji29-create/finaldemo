import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { MoistureReading, formatTimestamp } from '@/simulation/moistureSimulator';

interface MoistureChartProps {
  data: MoistureReading[];
}

const MoistureChart = ({ data }: MoistureChartProps) => {
  const chartData = data.map((reading) => ({
    time: formatTimestamp(reading.timestamp),
    moisture: reading.value,
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const value = payload[0].value;
      const status = value < 30 ? 'Low' : value <= 55 ? 'Optimal' : 'Wet';
      const statusColor = value < 30 ? 'text-destructive' : value <= 55 ? 'text-success' : 'text-warning';
      
      return (
        <div className="bg-card/95 backdrop-blur-sm rounded-lg border border-border shadow-lg p-3">
          <p className="text-sm text-muted-foreground mb-1">{label}</p>
          <p className="text-lg font-bold text-card-foreground">
            {value.toFixed(1)}%
          </p>
          <p className={`text-sm font-medium ${statusColor}`}>{status}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div 
      className="rounded-2xl bg-card shadow-card border border-border/50 p-6 animate-scale-in"
      style={{ animationDelay: '0.3s' }}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold font-display text-card-foreground">
            Moisture History
          </h3>
          <p className="text-sm text-muted-foreground">
            Real-time moisture tracking
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-0.5 bg-destructive rounded"></span>
            <span className="text-muted-foreground">Low (30%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-0.5 bg-warning rounded"></span>
            <span className="text-muted-foreground">Wet (55%)</span>
          </div>
        </div>
      </div>
      
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="moistureGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(122, 39%, 49%)" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="hsl(122, 39%, 49%)" stopOpacity={0.05}/>
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="hsl(var(--border))" 
              vertical={false}
            />
            <XAxis 
              dataKey="time" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine 
              y={30} 
              stroke="hsl(var(--destructive))" 
              strokeDasharray="5 5"
              strokeWidth={1.5}
            />
            <ReferenceLine 
              y={55} 
              stroke="hsl(var(--warning))" 
              strokeDasharray="5 5"
              strokeWidth={1.5}
            />
            <Area
              type="monotone"
              dataKey="moisture"
              stroke="hsl(122, 39%, 49%)"
              strokeWidth={2.5}
              fill="url(#moistureGradient)"
              dot={false}
              activeDot={{ 
                r: 6, 
                fill: "hsl(122, 39%, 49%)",
                stroke: "hsl(var(--card))",
                strokeWidth: 2
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MoistureChart;
