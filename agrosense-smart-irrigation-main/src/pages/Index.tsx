import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Dashboard from '@/components/Dashboard';
import Features from '@/components/Features';
import Footer from '@/components/Footer';
import { Helmet } from 'react-helmet';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>AgroSense - Smart Irrigation System | Team Inovatrix</title>
        <meta name="description" content="AgroSense is a smart IoT irrigation system that monitors soil moisture in real-time and provides intelligent irrigation recommendations for sustainable farming." />
        <meta name="keywords" content="smart irrigation, IoT, agriculture, soil moisture, sustainable farming, AgroSense" />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <Hero />
          <Dashboard />
          <Features />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
