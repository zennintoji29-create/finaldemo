import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Legend } from 'recharts';
import { Droplets, Cloud, Loader2 } from 'lucide-react';
import { format } from 'date-fns';

interface MoistureReading {
  id: string;
  moisture_level: number;
  status: string;
  recorded_at: string;
}

interface WeatherReading {
  id: string;
  temperature: number;
  humidity: number | null;
  precipitation_probability: number | null;
  weather_description: string | null;
  recorded_at: string;
}

const HistoryCharts = () => {
  const [moistureData, setMoistureData] = useState<MoistureReading[]>([]);
  const [weatherData, setWeatherData] = useState<WeatherReading[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('24h');

  useEffect(() => {
    fetchData();
  }, [timeRange]);

  const fetchData = async () => {
    setLoading(true);
    
    const now = new Date();
    let startDate = new Date();
    
    switch (timeRange) {
      case '1h':
        startDate.setHours(now.getHours() - 1);
        break;
      case '24h':
        startDate.setDate(now.getDate() - 1);
        break;
      case '7d':
        startDate.setDate(now.getDate() - 7);
        break;
      case '30d':
        startDate.setDate(now.getDate() - 30);
        break;
    }

    const [moistureRes, weatherRes] = await Promise.all([
      supabase
        .from('moisture_readings')
        .select('*')
        .gte('recorded_at', startDate.toISOString())
        .order('recorded_at', { ascending: true })
        .limit(500),
      supabase
        .from('weather_readings')
        .select('*')
        .gte('recorded_at', startDate.toISOString())
        .order('recorded_at', { ascending: true })
        .limit(500)
    ]);

    if (moistureRes.data) setMoistureData(moistureRes.data);
    if (weatherRes.data) setWeatherData(weatherRes.data);
    
    setLoading(false);
  };

  const formatMoistureData = moistureData.map(reading => ({
    time: format(new Date(reading.recorded_at), 'HH:mm'),
    date: format(new Date(reading.recorded_at), 'MMM dd'),
    moisture: Number(reading.moisture_level),
    status: reading.status,
  }));

  const formatWeatherData = weatherData.map(reading => ({
    time: format(new Date(reading.recorded_at), 'HH:mm'),
    date: format(new Date(reading.recorded_at), 'MMM dd'),
    temperature: Number(reading.temperature),
    humidity: reading.humidity ? Number(reading.humidity) : null,
    precipitation: reading.precipitation_probability ? Number(reading.precipitation_probability) : null,
  }));

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const noData = moistureData.length === 0 && weatherData.length === 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Time range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1h">Last Hour</SelectItem>
            <SelectItem value="24h">Last 24 Hours</SelectItem>
            <SelectItem value="7d">Last 7 Days</SelectItem>
            <SelectItem value="30d">Last 30 Days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {noData ? (
        <Card className="glass-card shadow-card">
          <CardContent className="py-16 text-center">
            <Droplets className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No Historical Data Yet</h3>
            <p className="text-muted-foreground">
              Start using the dashboard to record moisture and weather data for trend analysis.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="glass-card shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Droplets className="w-5 h-5 text-primary" />
                Moisture Levels
              </CardTitle>
            </CardHeader>
            <CardContent>
              {moistureData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={formatMoistureData}>
                    <defs>
                      <linearGradient id="moistureGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(122, 39%, 49%)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(122, 39%, 49%)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey={timeRange === '7d' || timeRange === '30d' ? 'date' : 'time'} 
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                    />
                    <YAxis 
                      domain={[0, 100]} 
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="moisture" 
                      stroke="hsl(122, 39%, 49%)" 
                      fill="url(#moistureGradient)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  No moisture data available
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="glass-card shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cloud className="w-5 h-5 text-primary" />
                Weather Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              {weatherData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={formatWeatherData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey={timeRange === '7d' || timeRange === '30d' ? 'date' : 'time'} 
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                    />
                    <YAxis 
                      yAxisId="temp"
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                    />
                    <YAxis 
                      yAxisId="percent"
                      orientation="right"
                      domain={[0, 100]}
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Line 
                      yAxisId="temp"
                      type="monotone" 
                      dataKey="temperature" 
                      stroke="hsl(38, 92%, 50%)" 
                      strokeWidth={2}
                      dot={false}
                      name="Temp (°C)"
                    />
                    <Line 
                      yAxisId="percent"
                      type="monotone" 
                      dataKey="humidity" 
                      stroke="hsl(200, 70%, 50%)" 
                      strokeWidth={2}
                      dot={false}
                      name="Humidity (%)"
                    />
                    <Line 
                      yAxisId="percent"
                      type="monotone" 
                      dataKey="precipitation" 
                      stroke="hsl(210, 80%, 60%)" 
                      strokeWidth={2}
                      dot={false}
                      name="Rain Prob (%)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  No weather data available
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default HistoryCharts;
