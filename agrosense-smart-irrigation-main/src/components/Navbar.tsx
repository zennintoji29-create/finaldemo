import { Link, useLocation } from 'react-router-dom';
import { Leaf, BarChart3 } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center shadow-glow">
              <Leaf className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold font-display text-foreground">
                AgroSense <span className="text-primary">🌿</span>
              </span>
              <span className="text-xs text-muted-foreground">Smart Irrigation</span>
            </div>
          </Link>
          
          <div className="flex items-center gap-4 md:gap-6">
            {isHomePage ? (
              <>
                <a href="#dashboard" className="hidden md:block text-muted-foreground hover:text-primary transition-colors font-medium">
                  Dashboard
                </a>
                <a href="#features" className="hidden md:block text-muted-foreground hover:text-primary transition-colors font-medium">
                  Features
                </a>
              </>
            ) : (
              <Link to="/" className="hidden md:block text-muted-foreground hover:text-primary transition-colors font-medium">
                Dashboard
              </Link>
            )}
            
            <Link 
              to="/history" 
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                location.pathname === '/history' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-accent/50 text-accent-foreground hover:bg-accent'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">History</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/50 text-accent-foreground text-sm">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse-soft"></span>
              <span>System Active</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
