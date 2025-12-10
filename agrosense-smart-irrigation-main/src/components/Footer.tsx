import { Heart, Leaf, Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <span className="text-lg font-bold font-display text-secondary-foreground">
                AgroSense
              </span>
              <p className="text-sm text-secondary-foreground/70">
                Smart Irrigation for Sustainable Farming
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <a 
              href="https://github.com/subhu132" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-secondary-foreground/20 transition-colors hover-scale"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href="https://www.linkedin.com/in/subhansu0969" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-secondary-foreground/20 transition-colors hover-scale"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="https://x.com/SOAsocialmedia/status/1998043340139581714" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-secondary-foreground/20 transition-colors hover-scale"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-secondary-foreground/80 flex items-center justify-center gap-2 flex-wrap">
            Built with 
            <Heart className="w-4 h-4 text-destructive fill-destructive animate-pulse-soft" /> 
            and innovation by 
            <span className="font-bold text-secondary-foreground">Team Inovatrix</span>
          </p>
          <p className="text-sm text-secondary-foreground/50 mt-2">
            © {new Date().getFullYear()} AgroSense. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
