
import React, { useEffect, useState } from 'react';
import { DESTINATIONS, EXPERIENCES, WHY_US, PROCESS, TESTIMONIALS } from './constants';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 py-6 px-8 md:px-16 flex justify-between items-center ${scrolled ? 'bg-[#F9F7F2]/90 backdrop-blur-md border-b border-[#1A1A1A]/10' : 'bg-transparent'}`}>
      <div className={`text-xl font-bold tracking-widest transition-colors duration-500 ${scrolled ? 'text-[#1A1A1A]' : 'text-white'}`}>
        KAIRALI <span className="font-light">&</span> CORAL
      </div>
      <div className={`hidden md:flex space-x-12 text-sm tracking-widest uppercase font-medium transition-colors duration-500 ${scrolled ? 'text-[#1A1A1A]' : 'text-white'}`}>
        <a href="#destinations" className="hover:opacity-60">Destinations</a>
        <a href="#experiences" className="hover:opacity-60">Experiences</a>
        <a href="#about" className="hover:opacity-60">Our Story</a>
        <a href="#contact" className="hover:opacity-60">Inquire</a>
      </div>
      <button className={`px-6 py-2 border text-xs tracking-widest uppercase transition-all duration-500 ${scrolled ? 'border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white' : 'border-white text-white hover:bg-white hover:text-[#1A1A1A]'}`}>
        Consult
      </button>
    </nav>
  );
};

const Hero: React.FC = () => (
  <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=2400" 
        alt="Kerala Backwaters at Dawn" 
        className="w-full h-full object-cover scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#F9F7F2]/20"></div>
    </div>
    
    <div className="relative z-10 text-center px-4 max-w-4xl">
      <h1 className="text-5xl md:text-8xl text-white mb-6 tracking-tight leading-none text-shadow">
        The rhythm of a slower world.
      </h1>
      <p className="text-lg md:text-2xl text-white/90 font-light mb-12 max-w-2xl mx-auto leading-relaxed text-shadow italic serif">
        Immersive journeys through the ancient soul of Kerala, the coral silences of Lakshadweep, and the infinite blues of the Maldives.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
        <a href="#destinations" className="px-10 py-4 bg-white text-[#1A1A1A] text-sm tracking-widest uppercase font-bold hover:bg-[#EAE2D1] transition-colors">
          Discover Journeys
        </a>
        <a href="#about" className="px-10 py-4 border border-white text-white text-sm tracking-widest uppercase font-bold hover:bg-white/10 transition-colors">
          The Philosophy
        </a>
      </div>
    </div>
    
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/60 animate-bounce">
      <span className="text-[10px] uppercase tracking-[0.3em] mb-2">Scroll</span>
      <div className="w-[1px] h-12 bg-white/40"></div>
    </div>
  </section>
);

const Destinations: React.FC = () => (
  <section id="destinations" className="py-24 px-8 md:px-16 lg:px-24 bg-[#F9F7F2]">
    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
      <div className="max-w-xl">
        <h2 className="text-4xl md:text-6xl mb-6">Our Sanctuary Lands</h2>
        <p className="text-[#4A4A4A] leading-relaxed">We focus on three distinct geographies, each chosen for its ability to recalibrate the senses and connect the traveler to a deeper heritage.</p>
      </div>
      <div className="flex gap-4">
        <div className="h-[1px] w-24 bg-[#1A1A1A]/20 mt-4 hidden lg:block"></div>
        <span className="text-xs uppercase tracking-widest opacity-40">View All Destinations</span>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
      {/* Kerala (Hero Destination) */}
      <div className="md:col-span-8 group overflow-hidden relative">
        <div className="aspect-[16/9] overflow-hidden">
          <img 
            src={DESTINATIONS[0].imageUrl} 
            alt={DESTINATIONS[0].name} 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
        </div>
        <div className="mt-8">
          <span className="text-xs uppercase tracking-[0.3em] text-[#8C7A5B] font-bold">The Cultural Hero</span>
          <h3 className="text-4xl mt-2 mb-4">{DESTINATIONS[0].name}</h3>
          <p className="text-[#4A4A4A] leading-relaxed mb-6 max-w-2xl">{DESTINATIONS[0].description}</p>
          <button className="text-sm font-bold border-b border-[#1A1A1A] pb-1 hover:opacity-50 transition-opacity">Explore Kerala</button>
        </div>
      </div>

      {/* Others */}
      <div className="md:col-span-4 flex flex-col gap-16">
        {DESTINATIONS.slice(1).map((dest) => (
          <div key={dest.id} className="group cursor-pointer">
            <div className="aspect-[4/3] overflow-hidden">
              <img 
                src={dest.imageUrl} 
                alt={dest.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
            </div>
            <div className="mt-6">
              <h3 className="text-2xl mb-2">{dest.name}</h3>
              <p className="text-sm text-[#4A4A4A] leading-relaxed line-clamp-2">{dest.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const ExperienceCard: React.FC<{ exp: typeof EXPERIENCES[0] }> = ({ exp }) => (
  <div className="flex flex-col h-full bg-white group">
    <div className="overflow-hidden aspect-[4/5]">
      <img 
        src={exp.imageUrl} 
        alt={exp.title} 
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
      />
    </div>
    <div className="p-8 flex-1 flex flex-col border border-t-0 border-[#1A1A1A]/10">
      <span className="text-[10px] uppercase tracking-widest text-[#8C7A5B] mb-4">{exp.travelerType}</span>
      <h3 className="text-2xl mb-6">{exp.title}</h3>
      <ul className="space-y-3 mb-8 flex-1">
        {exp.bullets.map((b, i) => (
          <li key={i} className="text-sm text-[#4A4A4A] flex items-start">
            <span className="mr-2 opacity-50">•</span>
            {b}
          </li>
        ))}
      </ul>
      <button className="text-xs uppercase tracking-widest font-bold text-[#1A1A1A] group-hover:translate-x-2 transition-transform inline-flex items-center">
        Learn More <span className="ml-2">→</span>
      </button>
    </div>
  </div>
);

const Experiences: React.FC = () => (
  <section id="experiences" className="py-24 px-8 md:px-16 lg:px-24 bg-[#1A2F1A] text-[#F9F7F2]">
    <div className="mb-16">
      <h2 className="text-4xl md:text-6xl mb-6">Signature Immersions</h2>
      <p className="text-[#F9F7F2]/60 max-w-xl leading-relaxed">Our experiences are not activities, but curated windows into a life lived differently. Each one is designed for the discerning explorer seeking depth over spectacle.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
      {EXPERIENCES.map((exp) => (
        <ExperienceCard key={exp.id} exp={exp} />
      ))}
    </div>
  </section>
);

const About: React.FC = () => (
  <section id="about" className="relative py-32 flex items-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1598018554441-b4d73a47d6ad?auto=format&fit=crop&q=80&w=2400" 
        alt="Heritage Texture" 
        className="w-full h-full object-cover opacity-20 grayscale"
      />
      <div className="absolute inset-0 bg-[#F9F7F2]/90"></div>
    </div>
    
    <div className="relative z-10 container mx-auto px-8 md:px-24 flex flex-col md:flex-row items-center gap-16">
      <div className="flex-1">
        <span className="text-xs uppercase tracking-[0.4em] text-[#8C7A5B] font-bold mb-6 block">Our Ethos</span>
        <h2 className="text-4xl md:text-6xl mb-8 leading-tight">We believe in cultural depth over mass tourism.</h2>
        <div className="space-y-6 text-lg text-[#4A4A4A] leading-relaxed max-w-2xl">
          <p>
            The world is loud enough. At Kairali & Coral, we curate silence. Our journeys are built on the foundations of authenticity, thoughtful pacing, and a deep respect for the communities that host us.
          </p>
          <p>
            We don’t just visit places; we inhabit them. Whether it’s a dawn ritual on the backwaters or a reef conservation dive in the Lakshadweep, every moment is a dialogue between traveler and place.
          </p>
        </div>
      </div>
      <div className="flex-1 relative">
        <div className="w-full aspect-square md:aspect-[3/4] overflow-hidden border-[20px] border-white shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1595180175510-9118c86d4e21?auto=format&fit=crop&q=80&w=1200" 
            alt="Kathakali Ritual" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute -bottom-8 -left-8 bg-[#8C7A5B] text-white p-8 max-w-[200px] hidden md:block">
          <p className="text-xs uppercase tracking-widest font-bold italic leading-loose">Detail is our definition of luxury.</p>
        </div>
      </div>
    </div>
  </section>
);

const WhyUs: React.FC = () => (
  <section className="py-24 px-8 md:px-16 lg:px-24 bg-[#EAE2D1]">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
      <div>
        <h2 className="text-4xl md:text-6xl mb-12">Why journey with us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-12 gap-x-8">
          {WHY_US.map((item, idx) => (
            <div key={idx} className="flex gap-6">
              <span className="text-[#8C7A5B] font-bold text-xl">0{idx + 1}</span>
              <p className="text-[#1A1A1A] font-medium leading-snug">{item}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-[#1A1A1A] p-12 text-[#F9F7F2]">
        <h3 className="text-3xl mb-8 italic serif">How it works</h3>
        <div className="space-y-12">
          {PROCESS.map((step, idx) => (
            <div key={idx} className="relative pl-12">
              <div className="absolute left-0 top-0 text-[#8C7A5B] font-bold text-sm tracking-widest uppercase">Step 0{idx+1}</div>
              <h4 className="text-xl mb-2">{step.title}</h4>
              <p className="text-[#F9F7F2]/60 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Testimonials: React.FC = () => (
  <section className="py-24 px-8 md:px-16 lg:px-24 bg-[#F9F7F2]">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl mb-4 italic serif">Narratives of the Soul</h2>
      <p className="text-[#4A4A4A]/60 uppercase tracking-widest text-xs">Stories from our global explorers</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
      {TESTIMONIALS.map((t) => (
        <div key={t.id} className="flex flex-col items-center text-center group">
          <div className="w-24 h-24 mb-8 overflow-hidden rounded-full grayscale hover:grayscale-0 transition-all duration-700">
            <img src={t.imageUrl} alt={t.author} className="w-full h-full object-cover" />
          </div>
          <blockquote className="text-xl italic mb-6 leading-relaxed text-[#1A1A1A]/80">
            "{t.quote}"
          </blockquote>
          <div className="mt-auto">
            <p className="font-bold text-sm tracking-widest uppercase">{t.author}</p>
            <p className="text-xs text-[#8C7A5B] uppercase tracking-wider mt-1">{t.location}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer id="contact" className="relative bg-[#1A1A1A] text-white pt-32 pb-16 px-8 md:px-24 overflow-hidden">
    <div className="absolute top-0 right-0 w-1/2 h-full z-0 opacity-20 pointer-events-none">
      <img src="https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&q=80&w=1200" alt="Sunset Palm" className="w-full h-full object-cover" />
    </div>

    <div className="relative z-10 max-w-4xl">
      <span className="text-xs uppercase tracking-[0.5em] text-[#8C7A5B] font-bold mb-8 block">Begin Your Narrative</span>
      <h2 className="text-5xl md:text-8xl mb-12 leading-tight">Quiet paths await.</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
        <div>
          <p className="text-xl text-white/60 font-light leading-relaxed mb-8 italic serif">
            We invite you to reach out for a private consultation. No pressure, just a conversation about the rhythms of your next journey.
          </p>
          <a href="mailto:concierge@kairalicoral.com" className="text-2xl border-b border-white/40 pb-2 hover:border-white transition-all inline-block">
            concierge@kairalicoral.com
          </a>
        </div>
        <div className="flex flex-col justify-end">
          <button className="px-12 py-5 bg-[#8C7A5B] text-white tracking-[0.3em] uppercase font-bold text-sm hover:bg-[#A6916D] transition-colors w-full md:w-auto">
            Request Itinerary
          </button>
        </div>
      </div>

      <div className="pt-16 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-xl font-bold tracking-[0.4em]">
          KAIRALI <span className="font-light">&</span> CORAL
        </div>
        <div className="flex gap-8 text-[10px] uppercase tracking-[0.3em] font-medium text-white/40">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">Journal</a>
          <a href="#" className="hover:text-white transition-colors">Legal</a>
        </div>
        <div className="text-[10px] uppercase tracking-[0.3em] text-white/20">
          &copy; {new Date().getFullYear()} Kairali & Coral Immersive.
        </div>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-[#8C7A5B] selection:text-white">
      <Navbar />
      <Hero />
      <Destinations />
      <Experiences />
      <About />
      <WhyUs />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default App;
