
import React, { useState, useEffect } from 'react';
import { 
  Coffee, 
  Sparkles, 
  BookOpen, 
  Globe, 
  ArrowRight, 
  Zap, 
  Heart, 
  MessageCircle, 
  MousePointer2, 
  Cloud,
  Bean,
  Wind,
  Layers,
  Star,
  CheckCircle2,
  ChevronRight,
  Github,
  Twitter,
  Instagram,
  Compass,
  Tent,
  Pin,
  Menu,
  X,
  Facebook,
  Linkedin
} from 'lucide-react';

// --- Types ---
interface FeatureCardProps {
  title: string;
  desc: string;
  icon: React.ReactNode;
  delay?: string;
}

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-4' : 'py-6 md:py-8'}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className={`flex justify-between items-center px-6 md:px-8 py-3 rounded-full transition-all duration-500 ${isScrolled ? 'backdrop-blur-lg shadow-sm bg-cream/80 border border-coffee/5' : 'bg-transparent'}`}>
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="bg-coffee p-1.5 md:p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
              <Coffee className="text-cream w-5 h-5 md:w-6 md:h-6" />
            </div>
            <span className="text-xl md:text-2xl font-bold text-coffee tracking-tight">Ticoo<span className="text-coffee/70 font-light">Tribe</span></span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-10 text-sm font-medium text-coffee">
            <a href="#features" className="hover:text-coffee/70 transition-colors uppercase tracking-widest">Expeditions</a>
            <a href="#community" className="hover:text-coffee/70 transition-colors uppercase tracking-widest">Marketplace</a>
            <a href="#roasters" className="hover:text-coffee/70 transition-colors uppercase tracking-widest">The Tribe</a>
            <button className="bg-coffee text-cream px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:scale-105 transition-all shadow-xl active:scale-95 anti-gravity">
              Join Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 text-coffee"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`lg:hidden fixed inset-0 z-40 bg-cream/95 backdrop-blur-xl transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
          <div className="flex flex-col items-center justify-center h-full gap-8 text-2xl font-serif text-coffee">
            <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-coffee/70 transition-colors uppercase tracking-widest">Expeditions</a>
            <a href="#community" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-coffee/70 transition-colors uppercase tracking-widest">Marketplace</a>
            <a href="#roasters" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-coffee/70 transition-colors uppercase tracking-widest">The Tribe</a>
            <button className="bg-coffee text-cream px-10 py-4 rounded-full font-bold uppercase tracking-wider shadow-xl active:scale-95 mt-4">
              Join Now
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => (
  <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center pt-24 pb-12 md:pt-32 md:pb-20 px-6 overflow-hidden">
    <div className="container mx-auto text-center relative z-10">
      <h1 className="text-4xl sm:text-5xl md:text-8xl font-serif font-bold text-coffee mb-6 md:mb-8 leading-tight md:leading-[1.1] tracking-tight animate-fadeIn">
        Ready to <br /><span className="text-coffee/40 italic">Escape</span>?
      </h1>
      
      <p className="text-lg md:text-2xl text-coffee mb-10 md:mb-12 max-w-3xl mx-auto leading-relaxed font-light opacity-90">
        Join the Ticoo Coffee Tribe. Discover the origins, the people, and the flavors behind your favorite brew. Welcome to a community where every cup feels like a getaway.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-6 md:gap-8 justify-center items-center">
        <button className="w-full sm:w-auto bg-coffee text-cream px-10 md:px-12 py-4 md:py-5 rounded-full font-bold text-base md:text-lg uppercase tracking-wider hover:-translate-y-1 transition-all duration-300 shadow-xl active:scale-95">
          Join Now
        </button>
      </div>
    </div>
  </section>
);

const TextureDivider = () => (
  <section className="relative w-full h-[200px] md:h-[400px] overflow-hidden my-0 p-0">
    <img 
      src="/ticoo_wbsuite_image.webp" 
      alt="Official Ticoo Coffee Tribe texture" 
      className="absolute inset-0 w-full h-full object-cover filter brightness-95"
    />
  </section>
);

const FeatureCard = ({ title, desc, icon }: FeatureCardProps) => (
  <div className="bg-cream border border-coffee/10 p-6 md:p-8 rounded-2xl text-center hover:shadow-lg transition-all duration-300">
    <div className="w-10 h-10 md:w-12 md:h-12 mx-auto text-coffee flex items-center justify-center mb-4 md:mb-6">
      {icon}
    </div>
    <h3 className="text-lg md:text-xl font-serif text-coffee mb-2 md:mb-3">{title}</h3>
    <p className="text-coffee/70 text-xs md:text-sm font-light leading-relaxed">{desc}</p>
  </div>
);

const Features = () => (
  <section id="features" className="py-20 md:py-32 px-6">
    <div className="container mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        <FeatureCard 
          icon={<Compass className="w-8 h-8" />}
          title="Passport to Flavor"
          desc="Travel the coffee belt through curated, single-origin beans."
        />
        <FeatureCard 
          icon={<Tent className="w-8 h-8" />}
          title="Brewing Basecamp"
          desc="Master portable and professional techniques with our expert-led guides."
        />
        <FeatureCard 
          icon={<Globe className="w-8 h-8" />}
          title="The Tribe Exchange"
          desc="Join a global collective of travelers and baristas sharing one passion."
        />
        <FeatureCard 
          icon={<Pin className="w-8 h-8" />}
          title="Traceable Roots"
          desc="Know exactly where your coffee comes from, from the farm gate to your travel mug."
        />
      </div>
    </div>
  </section>
);


const Footer = () => (
  <footer className="py-20 px-6 bg-cream border-t border-coffee/5">
    <div className="container mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20 text-coffee">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-8">
            <div className="bg-coffee p-2 rounded-xl">
              <Coffee className="text-cream w-6 h-6" />
            </div>
            <span className="text-3xl font-bold tracking-tighter">Ticoo<span className="font-light opacity-50">Tribe</span></span>
          </div>
          <p className="text-xl text-coffee/60 font-light max-w-sm">
            Go beyond your morning cup and see the beautiful places your coffee comes from.
          </p>
        </div>
        
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-8">Social Orbit</h4>
          <div className="flex flex-col gap-4 font-light text-coffee/60">
            <a href="#" className="hover:text-coffee transition-colors flex items-center gap-2"><Linkedin className="w-4 h-4" /> LinkedIn</a>
            <a href="#" className="hover:text-coffee transition-colors flex items-center gap-2"><Instagram className="w-4 h-4" /> Instagram</a>
            <a href="#" className="hover:text-coffee transition-colors flex items-center gap-2"><Facebook className="w-4 h-4" /> Facebook</a>
          </div>
        </div>
        
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-8">Legal Space</h4>
          <div className="flex flex-col gap-4 font-light text-coffee/60">
            <a href="#" className="hover:text-coffee transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-coffee transition-colors">Extraction Rights</a>
            <a href="#" className="hover:text-coffee transition-colors">Terms of Levitation</a>
          </div>
        </div>
      </div>
      
      <div className="pt-10 md:pt-12 border-t border-coffee/10 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 text-coffee/40 text-xs md:text-sm font-light">
        <p>&copy; {new Date().getFullYear()} Ticoo Coffee Tribe. All rights reserved.</p>
        <div className="flex gap-6 md:gap-10">
          <span className="hover:text-coffee transition-colors cursor-pointer">Built for the Abyss</span>
          <span className="hover:text-coffee transition-colors cursor-pointer flex items-center gap-2"><Wind className="w-3 h-3" /> 100% Wind Powered</span>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="selection:bg-coffee selection:text-cream">
      <Navbar />
      <main>
        <Hero />
        <TextureDivider />
        <Features />
        
        {/* Final CTA */}
        <section className="py-24 md:py-40 px-6 text-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle,rgba(75,54,33,0.03)_0%,transparent_70%)]" />
          <div className="container mx-auto relative z-10">
            <h2 className="text-4xl md:text-8xl font-serif text-coffee mb-8 md:mb-10 leading-tight">Ready to <br /><span className="text-coffee/40 italic">Escape</span>?</h2>
            <p className="text-lg md:text-xl text-coffee/60 mb-10 md:mb-12 max-w-xl mx-auto font-light leading-relaxed">
              The waitlist is filling fast. Secure your spot in the first wave of the Ticoo Coffee Tribe today.
            </p>
            <div className="inline-block anti-gravity">
              <button className="bg-coffee text-cream px-10 md:px-16 py-6 md:py-8 rounded-full font-bold text-lg md:text-2xl uppercase tracking-widest shadow-2xl hover:scale-110 transition-all active:scale-95 flex items-center gap-4">
                Join Now
                <ArrowRight className="w-6 md:w-8 h-6 md:h-8" />
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
