import { Droplets, Leaf, Sun } from 'lucide-react';
import { Button } from './ui/button';

const Hero = () => {
  const scrollToDashboard = () => {
    document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[70vh] gradient-hero overflow-hidden">
      {/* Leaf pattern overlay */}
      <div className="absolute inset-0 leaf-pattern opacity-30"></div>
      
      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 animate-float opacity-20">
        <Leaf className="w-16 h-16 text-primary-foreground" />
      </div>
      <div className="absolute top-40 right-20 animate-float opacity-20" style={{ animationDelay: '1s' }}>
        <Droplets className="w-12 h-12 text-primary-foreground" />
      </div>
      <div className="absolute bottom-32 left-1/4 animate-sway opacity-20">
        <Leaf className="w-20 h-20 text-primary-foreground transform rotate-45" />
      </div>
      <div className="absolute top-1/3 right-1/4 animate-float opacity-15" style={{ animationDelay: '2s' }}>
        <Sun className="w-14 h-14 text-primary-foreground" />
      </div>
      
      {/* Content */}
      <div className="relative container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-3xl mx-auto text-center">
          <div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/20 backdrop-blur-sm border border-primary-foreground/20 text-primary-foreground mb-8 animate-fade-in"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse-soft"></span>
            <span className="text-sm font-medium">Smart IoT Irrigation System</span>
          </div>
          
          <h1 
            className="text-4xl md:text-6xl font-bold font-display text-primary-foreground mb-6 animate-fade-in-up"
            style={{ animationDelay: '0.1s' }}
          >
            Cultivate Smarter with{' '}
            <span className="relative inline-block">
              AgroSense
              <svg 
                className="absolute -bottom-2 left-0 w-full" 
                viewBox="0 0 200 12" 
                fill="none"
              >
                <path 
                  d="M2 8C50 2 150 2 198 8" 
                  stroke="currentColor" 
                  strokeWidth="3" 
                  strokeLinecap="round"
                  className="text-accent"
                />
              </svg>
            </span>
          </h1>
          
          <p 
            className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            Monitor soil moisture in real-time, receive smart irrigation recommendations, 
            and optimize water usage for sustainable farming.
          </p>
          
          <div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
            style={{ animationDelay: '0.3s' }}
          >
            <Button 
              size="lg" 
              variant="hero"
              onClick={scrollToDashboard}
              className="min-w-[180px]"
            >
              <Droplets className="w-5 h-5" />
              View Dashboard
            </Button>
            <Button 
              size="lg" 
              variant="ghost"
              className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              Learn More
            </Button>
          </div>
        </div>
        
        {/* Stats */}
        <div 
          className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto mt-16 animate-fade-in-up"
          style={{ animationDelay: '0.4s' }}
        >
          {[
            { value: '40%', label: 'Water Saved' },
            { value: '24/7', label: 'Monitoring' },
            { value: '98%', label: 'Accuracy' },
          ].map((stat, i) => (
            <div 
              key={i}
              className="text-center p-4 rounded-xl bg-card/10 backdrop-blur-sm border border-primary-foreground/10"
            >
              <div className="text-2xl md:text-3xl font-bold text-primary-foreground">{stat.value}</div>
              <div className="text-sm text-primary-foreground/70">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Wave separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" className="w-full">
          <path 
            d="M0 120L48 110C96 100 192 80 288 70C384 60 480 60 576 65C672 70 768 80 864 85C960 90 1056 90 1152 85C1248 80 1344 70 1392 65L1440 60V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z" 
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
