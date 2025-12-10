import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HistoryCharts from '@/components/HistoryCharts';
import HistoryTable from '@/components/HistoryTable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart3, Table, Database } from 'lucide-react';
import { Helmet } from 'react-helmet';

const History = () => {
  const [activeTab, setActiveTab] = useState('charts');

  return (
    <>
      <Helmet>
        <title>Historical Trends - AgroSense Smart Irrigation</title>
        <meta name="description" content="View historical moisture and weather data trends for smart irrigation analysis" />
      </Helmet>
      
      <div className="min-h-screen bg-background leaf-pattern">
        <Navbar />
        
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
                Historical Trends & Reports
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Analyze moisture and weather patterns over time for better irrigation planning
              </p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
                <TabsTrigger value="charts" className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Charts
                </TabsTrigger>
                <TabsTrigger value="data" className="flex items-center gap-2">
                  <Database className="w-4 h-4" />
                  Database
                </TabsTrigger>
              </TabsList>

              <TabsContent value="charts" className="animate-fade-in">
                <HistoryCharts />
              </TabsContent>

              <TabsContent value="data" className="animate-fade-in">
                <HistoryTable />
              </TabsContent>
            </Tabs>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default History;
