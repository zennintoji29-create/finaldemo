import { Droplets, Cloud, BarChart3, Zap, Leaf, Shield } from 'lucide-react';

const features = [
  {
    icon: Droplets,
    title: 'Real-Time Monitoring',
    description: 'Track soil moisture levels 24/7 with precision IoT sensors for optimal irrigation timing.',
  },
  {
    icon: Cloud,
    title: 'Weather Integration',
    description: 'Automatically adjust irrigation based on local weather forecasts and precipitation data.',
  },
  {
    icon: BarChart3,
    title: 'Historical Analytics',
    description: 'Analyze trends over time with comprehensive charts and database records.',
  },
  {
    icon: Zap,
    title: 'Smart Recommendations',
    description: 'AI-powered irrigation advice that saves water and improves crop health.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Farming',
    description: 'Reduce water waste by up to 40% with intelligent irrigation scheduling.',
  },
  {
    icon: Shield,
    title: 'Reliable & Secure',
    description: 'Cloud-backed data storage with realtime sync and secure access.',
  },
];

const Features = () => {
  return (
    <section id="features" className="py-20 relative overflow-hidden">
      {/* Green gradient background */}
      <div className="absolute inset-0 gradient-hero opacity-90"></div>
      <div className="absolute inset-0 leaf-pattern opacity-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-foreground/20 text-primary-foreground text-sm font-medium mb-4 animate-fade-in">
            Key Features
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-primary-foreground mb-4 animate-fade-in">
            Smart Irrigation Made Simple
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto animate-fade-in">
            Everything you need to optimize water usage and grow healthier crops
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-card/10 backdrop-blur-sm border border-primary-foreground/20 hover:bg-card/20 transition-all duration-300 animate-scale-in hover-scale"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary-foreground/20 flex items-center justify-center mb-4 group-hover:bg-primary-foreground/30 transition-colors">
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold font-display text-primary-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-primary-foreground/70 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Wave separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" className="w-full">
          <path 
            d="M0 60L48 65C96 70 192 80 288 85C384 90 480 90 576 85C672 80 768 70 864 65C960 60 1056 60 1152 65C1248 70 1344 80 1392 85L1440 90V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z" 
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default Features;
