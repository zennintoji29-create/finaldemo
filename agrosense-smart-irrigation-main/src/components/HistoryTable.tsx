import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Loader2, Droplets, Cloud, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
  location_name: string | null;
  recorded_at: string;
}

const HistoryTable = () => {
  const [moistureData, setMoistureData] = useState<MoistureReading[]>([]);
  const [weatherData, setWeatherData] = useState<WeatherReading[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTable, setActiveTable] = useState('moisture');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);

    const [moistureRes, weatherRes] = await Promise.all([
      supabase
        .from('moisture_readings')
        .select('*')
        .order('recorded_at', { ascending: false })
        .limit(100),
      supabase
        .from('weather_readings')
        .select('*')
        .order('recorded_at', { ascending: false })
        .limit(100)
    ]);

    if (moistureRes.data) setMoistureData(moistureRes.data);
    if (weatherRes.data) setWeatherData(weatherRes.data);
    
    setLoading(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'alert':
        return 'bg-destructive text-destructive-foreground';
      case 'normal':
        return 'bg-success text-success-foreground';
      case 'wet':
        return 'bg-blue-500 text-white';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <Card className="glass-card shadow-card">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          Database Records
        </CardTitle>
        <Button variant="outline" size="sm" onClick={fetchData} className="gap-2">
          <RefreshCw className="w-4 h-4" />
          Refresh
        </Button>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTable} onValueChange={setActiveTable}>
          <TabsList className="mb-4">
            <TabsTrigger value="moisture" className="gap-2">
              <Droplets className="w-4 h-4" />
              Moisture ({moistureData.length})
            </TabsTrigger>
            <TabsTrigger value="weather" className="gap-2">
              <Cloud className="w-4 h-4" />
              Weather ({weatherData.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="moisture">
            {moistureData.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No moisture readings recorded yet
              </div>
            ) : (
              <div className="rounded-lg border border-border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>Moisture Level</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {moistureData.map((reading) => (
                      <TableRow key={reading.id}>
                        <TableCell className="font-mono text-sm">
                          {format(new Date(reading.recorded_at), 'MMM dd, yyyy HH:mm:ss')}
                        </TableCell>
                        <TableCell>
                          <span className="font-semibold">{Number(reading.moisture_level).toFixed(1)}%</span>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(reading.status)}>
                            {reading.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </TabsContent>

          <TabsContent value="weather">
            {weatherData.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No weather readings recorded yet
              </div>
            ) : (
              <div className="rounded-lg border border-border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>Temperature</TableHead>
                      <TableHead>Humidity</TableHead>
                      <TableHead>Rain Probability</TableHead>
                      <TableHead>Description</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {weatherData.map((reading) => (
                      <TableRow key={reading.id}>
                        <TableCell className="font-mono text-sm">
                          {format(new Date(reading.recorded_at), 'MMM dd, yyyy HH:mm:ss')}
                        </TableCell>
                        <TableCell>
                          <span className="font-semibold">{Number(reading.temperature).toFixed(1)}°C</span>
                        </TableCell>
                        <TableCell>
                          {reading.humidity ? `${Number(reading.humidity).toFixed(0)}%` : '-'}
                        </TableCell>
                        <TableCell>
                          {reading.precipitation_probability ? `${Number(reading.precipitation_probability).toFixed(0)}%` : '-'}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {reading.weather_description || '-'}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default HistoryTable;
