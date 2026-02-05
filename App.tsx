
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
  Instagram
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

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-4' : 'py-8'}`}>
      <div className="container mx-auto px-6">
        <div className={`flex justify-between items-center px-8 py-3 rounded-full transition-all duration-500 ${isScrolled ? 'glass-card shadow-lg bg-white/60' : 'bg-transparent'}`}>
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="bg-coffee p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
              <Coffee className="text-cream w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-coffee tracking-tight">Ticoo<span className="text-coffee/70 font-light">Tribe</span></span>
          </div>
          
          <div className="hidden lg:flex items-center gap-10 text-sm font-medium text-coffee">
            <a href="#features" className="hover:text-coffee/70 transition-colors uppercase tracking-widest">Features</a>
            <a href="#community" className="hover:text-coffee/70 transition-colors uppercase tracking-widest">Community</a>
            <a href="#roasters" className="hover:text-coffee/70 transition-colors uppercase tracking-widest">Roasters</a>
            <button className="bg-coffee text-cream px-8 py-3 rounded-full font-bold hover:scale-105 transition-all shadow-xl active:scale-95 anti-gravity">
              Join Waitlist
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-32 pb-20 px-6 overflow-hidden">
    {/* Decorative floating elements for Anti-Gravity feel */}
    <div className="absolute top-40 left-[10%] w-32 h-32 bg-coffee/5 rounded-full blur-3xl anti-gravity" />
    <div className="absolute bottom-40 right-[15%] w-64 h-64 bg-coffee/10 rounded-full blur-3xl anti-gravity" style={{ animationDelay: '-2s' }} />
    <div className="absolute top-1/4 right-[20%] w-24 h-24 bg-coffee/5 rounded-full blur-2xl anti-gravity" style={{ animationDelay: '-4s' }} />
    
    <div className="container mx-auto text-center relative z-10">
      <div className="inline-flex items-center gap-2 px-5 py-2 mb-8 text-sm font-bold tracking-widest text-coffee uppercase bg-coffee/5 rounded-full anti-gravity border border-coffee/10">
        <Cloud className="w-4 h-4 animate-pulse" />
        The Future of Coffee Culture
      </div>
      
      <h1 className="text-6xl md:text-9xl font-serif text-coffee mb-8 leading-[0.9] tracking-tight">
        Elevate Your <br />
        <span className="text-coffee/40 italic font-light">Coffee Ritual</span> <br />
        <span className="relative inline-block">
          Beyond Gravity
          <div className="absolute -right-12 top-0 anti-gravity opacity-30">
            <Bean className="w-16 h-16 rotate-45" />
          </div>
        </span>
      </h1>
      
      <p className="text-xl md:text-2xl text-coffee/60 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
        Join the <strong className="text-coffee font-medium">Ticoo Coffee Tribe</strong>. Experience a weightless community for 
        <strong className="text-coffee font-medium"> home baristas</strong> obsessed with perfecting the <strong className="text-coffee font-medium text-accent">extraction ritual</strong>. 
        Track, share, and discover the next dimension of taste.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
        <button className="group relative bg-coffee text-white px-12 py-6 rounded-full font-bold text-lg shadow-[0_20px_50px_rgba(75,54,33,0.3)] hover:shadow-[0_25px_60px_rgba(75,54,33,0.4)] hover:-translate-y-2 transition-all duration-300 anti-gravity">
          <span className="flex items-center gap-3">
            Join Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </span>
        </button>
        <button className="flex items-center gap-2 text-coffee font-bold border-b-2 border-coffee/20 hover:border-coffee transition-all py-1">
          Explore the Roadmap <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      
      {/* Floating social proof */}
      <div className="mt-20 flex items-center justify-center gap-12 text-coffee/40 anti-gravity" style={{ animationDelay: '-1s' }}>
        <div className="flex flex-col items-center">
          <span className="text-4xl font-serif text-coffee">12k+</span>
          <span className="text-xs uppercase tracking-[0.2em]">Live Members</span>
        </div>
        <div className="w-px h-12 bg-coffee/10" />
        <div className="flex flex-col items-center">
          <span className="text-4xl font-serif text-coffee">4.9/5</span>
          <span className="text-xs uppercase tracking-[0.2em]">Extraction Accuracy</span>
        </div>
        <div className="w-px h-12 bg-coffee/10" />
        <div className="flex flex-col items-center">
          <span className="text-4xl font-serif text-coffee">250+</span>
          <span className="text-xs uppercase tracking-[0.2em]">Global Roasters</span>
        </div>
      </div>
    </div>
  </section>
);

const FeatureCard = ({ title, desc, icon, delay = '0s' }: FeatureCardProps) => (
  <div className="group glass-card p-10 rounded-[3rem] text-left hover:-translate-y-4 transition-all duration-500 anti-gravity cursor-default" style={{ animationDelay: delay }}>
    <div className="w-16 h-16 bg-coffee text-cream rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:rotate-12 transition-transform duration-500">
      {icon}
    </div>
    <h3 className="text-2xl font-serif text-coffee mb-4 tracking-tight">{title}</h3>
    <p className="text-coffee/60 leading-relaxed font-light">{desc}</p>
    <div className="mt-8 flex items-center text-coffee/40 group-hover:text-coffee transition-colors">
      <span className="text-sm font-bold uppercase tracking-widest">Learn More</span>
      <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
    </div>
  </div>
);

const Features = () => (
  <section id="features" className="py-32 px-6 bg-white/30">
    <div className="container mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-20 animate-fadeIn">
        <h2 className="text-4xl md:text-6xl font-serif text-coffee mb-6">Master Your <br /><span className="text-coffee/40 italic">Extraction Ritual</span></h2>
        <p className="text-coffee/50 text-xl font-light">Tools designed to negate the weight of complexity, making every brew a moment of levitation.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <FeatureCard 
          icon={<Sparkles className="w-8 h-8" />}
          title="Sippity AI"
          desc="Your personal coffee sommelier in the clouds. Get real-time feedback on your brew dynamics and flavor profile."
          delay="0s"
        />
        <FeatureCard 
          icon={<BookOpen className="w-8 h-8" />}
          title="Smart Brew Journal"
          desc="Digital logs that update with every pour. Track grind size, temperature, and TDS with weightless effort."
          delay="-1.5s"
        />
        <FeatureCard 
          icon={<Globe className="w-8 h-8" />}
          title="Global Roaster Discovery"
          desc="Fly across continents to find unique lots. Direct access to the world's most innovative specialty roasters."
          delay="-3s"
        />
      </div>
    </div>
  </section>
);

const VisualShowcase = () => (
  <section className="py-20 px-6 overflow-hidden">
    <div className="container mx-auto">
      <div className="glass-card rounded-[4rem] overflow-hidden p-4">
        <div className="relative aspect-[21/9] rounded-[3rem] overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1442550528053-c431ecb55509?auto=format&fit=crop&q=80&w=2000" 
            alt="Coffee ritual" 
            className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-coffee/80 via-transparent to-transparent opacity-60" />
          <div className="absolute bottom-12 left-12 max-w-xl text-white">
            <h3 className="text-4xl md:text-6xl font-serif mb-4">Weightless Extraction</h3>
            <p className="text-lg opacity-90 font-light">"The moment the first drop hits the scale, time stops. Ticoo makes the complex feel effortless."</p>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
             <div className="w-24 h-24 rounded-full glass-card flex items-center justify-center text-coffee anti-gravity cursor-pointer hover:scale-110 transition-transform">
               <Zap className="w-10 h-10 fill-current" />
             </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const StatsSection = () => (
  <section className="py-32 bg-coffee text-cream relative overflow-hidden">
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-10 left-10"><Cloud className="w-32 h-32" /></div>
      <div className="absolute bottom-10 right-10 rotate-180"><Cloud className="w-48 h-48" /></div>
    </div>
    
    <div className="container mx-auto px-6 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">The Science of <br /><span className="text-cream/40 italic">Levitation</span></h2>
          <p className="text-xl text-cream/70 mb-10 font-light leading-relaxed">
            We don't just log coffee; we map the molecular architecture of your morning ritual. Join a community that treats every bean like a celestial event.
          </p>
          <div className="space-y-6">
            {[
              "Precision Extraction Modeling",
              "Community-Ranked Brew Profiles",
              "Molecular Scent Profiling",
              "Zero-Gravity Distribution Tools"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 group cursor-default">
                <div className="w-8 h-8 rounded-full border border-cream/20 flex items-center justify-center group-hover:bg-cream group-hover:text-coffee transition-all">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <span className="text-lg font-light group-hover:translate-x-2 transition-transform">{item}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="relative">
          <div className="aspect-square glass-card rounded-full p-12 anti-gravity border-cream/10">
            <div className="w-full h-full rounded-full border-2 border-dashed border-cream/20 flex items-center justify-center animate-[spin_20s_linear_infinite]">
              <div className="absolute -top-4 bg-coffee p-2 rounded-lg border border-cream/20"><Bean className="w-6 h-6" /></div>
              <div className="absolute -bottom-4 bg-coffee p-2 rounded-lg border border-cream/20"><Star className="w-6 h-6" /></div>
              <div className="absolute -left-4 bg-coffee p-2 rounded-lg border border-cream/20"><Wind className="w-6 h-6" /></div>
              <div className="absolute -right-4 bg-coffee p-2 rounded-lg border border-cream/20"><Layers className="w-6 h-6" /></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center flex-col text-center">
              <span className="text-8xl font-serif mb-2">99%</span>
              <span className="text-xs uppercase tracking-[0.3em] opacity-60">Success Rate</span>
            </div>
          </div>
        </div>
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
            Elevating the home barista experience to new heights and zero gravity.
          </p>
        </div>
        
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-8">Social Orbit</h4>
          <div className="flex flex-col gap-4 font-light text-coffee/60">
            <a href="#" className="hover:text-coffee transition-colors flex items-center gap-2"><Twitter className="w-4 h-4" /> Twitter / X</a>
            <a href="#" className="hover:text-coffee transition-colors flex items-center gap-2"><Instagram className="w-4 h-4" /> Instagram</a>
            <a href="#" className="hover:text-coffee transition-colors flex items-center gap-2"><Github className="w-4 h-4" /> GitHub</a>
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
      
      <div className="pt-12 border-t border-coffee/10 flex flex-col md:flex-row justify-between items-center gap-8 text-coffee/40 text-sm font-light">
        <p>&copy; {new Date().getFullYear()} Ticoo Coffee Tribe. All rights reserved.</p>
        <div className="flex gap-10">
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
        <Features />
        <VisualShowcase />
        <StatsSection />
        
        {/* Final CTA */}
        <section className="py-40 px-6 text-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle,rgba(75,54,33,0.03)_0%,transparent_70%)]" />
          <div className="container mx-auto relative z-10">
            <h2 className="text-5xl md:text-8xl font-serif text-coffee mb-10 leading-tight">Ready to <br /><span className="text-coffee/40 italic">Escape</span> Earth?</h2>
            <p className="text-xl text-coffee/60 mb-12 max-w-xl mx-auto font-light leading-relaxed">
              The waitlist is filling fast. Secure your spot in the first wave of the Ticoo Coffee Tribe today.
            </p>
            <div className="inline-block anti-gravity">
              <button className="bg-coffee text-white px-16 py-8 rounded-full font-bold text-2xl shadow-2xl hover:scale-110 transition-all active:scale-95 flex items-center gap-4">
                Join Now
                <ArrowRight className="w-8 h-8" />
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
