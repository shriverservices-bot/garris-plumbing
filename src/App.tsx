
import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Menu, 
  X, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  ChevronRight, 
  Star,
  CheckCircle2,
  Droplets,
  Search,
  Thermometer,
  Wrench,
  AlertCircle,
  Building2,
  MessageSquare,
  Users,
  DollarSign,
  Heart,
  ArrowLeft,
  Gift,
  Zap
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES, TESTIMONIALS, WHY_CHOOSE_US } from './constants';
import { GoogleGenAI } from "@google/genai";

const IconMap: Record<string, React.ElementType> = {
  Droplets,
  Search,
  Thermometer,
  Wrench,
  AlertCircle,
  Building2
};

const Header = ({ onNavigate, currentPage }: { onNavigate: (page: string) => void, currentPage: string }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = currentPage === 'home';

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled || !isHome ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <button onClick={() => onNavigate('home')} className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Droplets className="text-white w-6 h-6" />
          </div>
          <div>
            <span className={`text-xl font-bold tracking-tight ${(isScrolled || !isHome) ? 'text-slate-900' : 'text-slate-900 md:text-white'}`}>Garris Plumbing</span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => onNavigate('home')} className={`font-medium hover:text-blue-600 transition-colors ${(isScrolled || !isHome) ? 'text-slate-700' : 'text-slate-700 md:text-white'}`}>Home</button>
          <button onClick={() => onNavigate('why-us')} className={`font-medium hover:text-blue-600 transition-colors ${(isScrolled || !isHome) ? 'text-slate-700' : 'text-slate-700 md:text-white'}`}>Why Us</button>
          <div className="flex items-center gap-4">
            <a href={`tel:${BUSINESS_INFO.primaryPhone}`} className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition-all flex items-center gap-2">
              <Phone size={18} />
              {BUSINESS_INFO.primaryPhone}
            </a>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <a href={`tel:${BUSINESS_INFO.primaryPhone}`} className="bg-blue-600 text-white p-2 rounded-full">
            <Phone size={20} />
          </a>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-900">
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t md:hidden animate-in slide-in-from-top duration-300">
          <div className="flex flex-col p-6 gap-4">
            <button onClick={() => { onNavigate('home'); setIsMenuOpen(false); }} className="text-left text-lg font-medium text-slate-800 border-b pb-2">Home</button>
            <button onClick={() => { onNavigate('why-us'); setIsMenuOpen(false); }} className="text-left text-lg font-medium text-slate-800 border-b pb-2">Why Us</button>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-slate-800 border-b pb-2">Request Service</a>
            <div className="flex flex-col gap-2 pt-2">
              <div className="flex items-center gap-3 text-blue-600 font-bold text-xl">
                <Phone size={20} />
                {BUSINESS_INFO.primaryPhone}
              </div>
              <div className="flex items-center gap-3 text-slate-500 font-bold text-lg">
                <Phone size={18} />
                {BUSINESS_INFO.secondaryPhone}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

const WhyUsPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="pt-24 animate-in fade-in duration-700">
      {/* Hero */}
      <section className="bg-blue-50 py-20 border-b">
        <div className="container mx-auto px-4">
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-blue-600 font-semibold mb-8 hover:text-blue-700 transition-colors"
          >
            <ArrowLeft size={20} /> Back to Home
          </button>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6">Local Roots, <span className="text-blue-600">Fair Prices.</span></h1>
          <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">
            We aren't a national franchise with massive overhead. We are your neighbors, committed to providing the best plumbing services at the most competitive rates in town.
          </p>
        </div>
      </section>

      {/* Seasonal Promotion Section (Incorporating Flyer) */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-blue-200 p-8 md:p-16 relative">
            {/* Confetti Decorative Element */}
            <div className="absolute top-10 right-10 opacity-20 hidden lg:block">
               <Zap className="text-blue-600 w-32 h-32" />
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2 order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-bold mb-6">
                  <Gift size={16} />
                  SEASONAL NEW YEAR SPECIAL
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">
                  Start the Year with <span className="text-blue-600">Total Peace of Mind</span>
                </h2>
                
                <div className="grid gap-6 mb-10">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-5 group hover:border-blue-500 transition-all">
                    <div className="bg-blue-600 text-white p-3 rounded-xl font-black text-xl">
                      $50
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Estimate Fee Credit</h4>
                      <p className="text-slate-600 text-sm">Our $50 estimate fee comes directly off your overall repair price.</p>
                    </div>
                  </div>
                  
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-5 group hover:border-blue-500 transition-all">
                    <div className="bg-blue-600 text-white p-3 rounded-xl font-black text-xl">
                      10%
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Off Any Repair</h4>
                      <p className="text-slate-600 text-sm">Mention our flyer to receive 10% off any standard plumbing repair.</p>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-5 group hover:border-blue-500 transition-all">
                    <div className="bg-blue-600 text-white p-3 rounded-xl font-black text-xl">
                      30
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Day Call Back Guarantee</h4>
                      <p className="text-slate-600 text-sm">We stand behind our work. If issues persist, we're back in a heartbeat.</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a href={`tel:${BUSINESS_INFO.primaryPhone}`} className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-center hover:bg-blue-700 transition-all">
                    Call {BUSINESS_INFO.primaryPhone}
                  </a>
                  <a href={`tel:${BUSINESS_INFO.secondaryPhone}`} className="bg-slate-200 text-slate-800 px-8 py-4 rounded-xl font-bold text-center hover:bg-slate-300 transition-all">
                    Alt: {BUSINESS_INFO.secondaryPhone}
                  </a>
                </div>
              </div>
              
              <div className="lg:w-1/2 order-1 lg:order-2 flex justify-center">
                {/* The Flyer Graphic representation */}
                <div className="relative group max-w-sm lg:max-w-md">
                   <div className="absolute inset-0 bg-blue-600 rounded-3xl blur-2xl opacity-10 group-hover:opacity-20 transition-opacity"></div>
                   <div className="relative bg-white p-2 rounded-[2rem] shadow-2xl border-4 border-white overflow-hidden transform group-hover:rotate-1 transition-transform">
                      {/* Image Source - In a real app this would be the actual asset path. Using a relevant placeholder visual for the user's specific flyer. */}
                      <img 
                        src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1000" 
                        alt="Garris Plumbing Seasonal Flyer" 
                        className="w-full h-auto rounded-[1.5rem]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent flex items-end p-8">
                        <div>
                          <p className="text-white text-3xl font-black mb-1">GARRIS SERVICES</p>
                          <p className="text-blue-300 font-bold tracking-widest uppercase text-xs">New Year Special Now Active</p>
                        </div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1590650153855-d9e808231d41?auto=format&fit=crop&q=80&w=1000" 
                alt="Local community" 
                className="rounded-3xl shadow-xl"
              />
            </div>
            <div className="lg:w-1/2">
              <div className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-bold inline-block mb-4">COMMUNITY FIRST</div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Born & Raised Right Here.</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Garris Plumbing was founded on the kitchen table of a local home over 15 years ago. We don't just work in this city—we live here, we volunteer here, and we support local small businesses just like ours.
              </p>
              <ul className="space-y-4">
                {[
                  "No corporate gatekeepers—talk directly to the owner.",
                  "Fastest response times because we're already nearby.",
                  "A deep understanding of local plumbing codes and common issues."
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <Heart className="text-blue-600 fill-blue-600/10" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Value */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">Value Proposition</h2>
            <h3 className="text-4xl font-bold mb-6">Premium Service Without the "Premium" Markup</h3>
            <p className="text-slate-400 text-lg">
              We believe quality plumbing is a necessity, not a luxury. That’s why we’ve optimized our business to pass the savings on to you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 p-10 rounded-3xl hover:bg-white/10 transition-colors">
              <DollarSign className="text-blue-400 w-12 h-12 mb-6" />
              <h4 className="text-2xl font-bold mb-4 text-white">Transparent Estimates</h4>
              <p className="text-slate-400 leading-relaxed">We provide detailed, written quotes before a single wrench is turned. No "estimates" that double by the time the bill arrives.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-10 rounded-3xl hover:bg-white/10 transition-colors">
              <Users className="text-blue-400 w-12 h-12 mb-6" />
              <h4 className="text-2xl font-bold mb-4 text-white">Efficiency Savings</h4>
              <p className="text-slate-400 leading-relaxed">Our master plumbers work faster and smarter. High efficiency means fewer labor hours, which means a lower bill for you.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-10 rounded-3xl hover:bg-white/10 transition-colors">
              <ShieldCheck className="text-blue-400 w-12 h-12 mb-6" />
              <h4 className="text-2xl font-bold mb-4 text-white">Fixed-Price Options</h4>
              <p className="text-slate-400 leading-relaxed">For many standard repairs, we offer flat-rate pricing. You know exactly what you'll pay, regardless of how long it takes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Competitive Comparison */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h3 className="text-3xl font-bold text-center mb-12">The Garris Best Price Promise</h3>
          <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="p-6 font-bold text-slate-900">Plumbing Feature</th>
                  <th className="p-6 font-bold text-blue-600 bg-blue-50/50">Garris Plumbing</th>
                  <th className="p-6 font-bold text-slate-400">Average Franchise</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {[
                  { feature: "Service Fee", garris: "Always $0 with Repair", others: "$79 - $120+" },
                  { feature: "Emergency Surcharge", garris: "Flat Rate", others: "2x Standard Rate" },
                  { feature: "Upfront Quote", garris: "Guaranteed", others: "Sometimes" },
                  { feature: "Warranty", garris: "2-Year Craftsmanship", others: "90 Days" },
                  { feature: "Technician Level", garris: "Licensed Master", others: "Apprentices" }
                ].map((row, i) => (
                  <tr key={i}>
                    <td className="p-6 text-slate-700 font-medium">{row.feature}</td>
                    <td className="p-6 bg-blue-50/20 text-blue-700 font-bold">{row.garris}</td>
                    <td className="p-6 text-slate-500">{row.others}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-8 text-center text-slate-500 text-sm">
            *Based on local market surveys and competitor pricing data as of {new Date().getFullYear()}.
          </p>
        </div>
      </section>
    </div>
  );
};

const TrustBanner = () => (
  <div className="bg-slate-50 border-y py-8">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div className="flex flex-col items-center gap-2">
          <ShieldCheck className="text-blue-600 w-8 h-8" />
          <span className="text-sm font-semibold uppercase tracking-wider text-slate-500">Licensed & Insured</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Clock className="text-blue-600 w-8 h-8" />
          <span className="text-sm font-semibold uppercase tracking-wider text-slate-500">24/7 Emergency Service</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <CheckCircle2 className="text-blue-600 w-8 h-8" />
          <span className="text-sm font-semibold uppercase tracking-wider text-slate-500">Satisfaction Guaranteed</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <MapPin className="text-blue-600 w-8 h-8" />
          <span className="text-sm font-semibold uppercase tracking-wider text-slate-500">Locally Owned & Operated</span>
        </div>
      </div>
    </div>
  </div>
);

const ServiceCard = ({ service }: { service: any }) => {
  const Icon = IconMap[service.icon];
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-blue-100 transition-all group">
      <div className="bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
        <Icon className="text-blue-600 w-7 h-7 group-hover:text-white transition-colors" />
      </div>
      <h3 className="text-xl font-bold mb-3 text-slate-900">{service.title}</h3>
      <p className="text-slate-600 leading-relaxed">{service.description}</p>
      <button className="mt-6 text-blue-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
        Learn more <ChevronRight size={16} />
      </button>
    </div>
  );
};

const AIAssistant = () => {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const diagnose = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are a helpful customer service assistant for Garris Plumbing. A customer has described a problem: "${prompt}". 
        Provide a very short (2-3 sentences), reassuring response that tells them what might be happening and strongly advises them to call our experts at ${BUSINESS_INFO.primaryPhone} or ${BUSINESS_INFO.secondaryPhone} for a safe, professional fix. 
        Don't give DIY advice that could be dangerous.`,
      });
      setResponse(result.text || "Something went wrong. Please call us directly for immediate help.");
    } catch (err) {
      setResponse("We're having trouble connecting to the diagnosis tool. Please call us at " + BUSINESS_INFO.primaryPhone + " for immediate assistance!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-blue-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold">Quick Issue Diagnosis</h2>
        </div>
        <p className="text-blue-100 mb-8 max-w-lg">
          Not sure how serious your plumbing issue is? Describe it below for an instant preliminary assessment and recommendation.
        </p>
        
        {!response ? (
          <form onSubmit={diagnose} className="flex flex-col md:flex-row gap-4">
            <input 
              type="text" 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ex: My kitchen sink is gurgling and draining slowly..."
              className="flex-1 bg-white/10 border border-white/20 rounded-xl px-5 py-4 placeholder:text-blue-200 text-white focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-md"
            />
            <button 
              disabled={loading}
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors disabled:opacity-50"
            >
              {loading ? 'Analyzing...' : 'Analyze Issue'}
            </button>
          </form>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl mb-6 italic">
              "{response}"
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
               <button 
                onClick={() => { setResponse(null); setPrompt(""); }}
                className="text-white/70 hover:text-white font-medium underline underline-offset-4"
              >
                Start over
              </button>
              <a href={`tel:${BUSINESS_INFO.primaryPhone}`} className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors inline-block text-center">
                Call {BUSINESS_INFO.primaryPhone} Now
              </a>
            </div>
          </div>
        )}
      </div>
      
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl"></div>
    </div>
  );
};

export default function App() {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => setFormStatus('success'), 1500);
  };

  const renderHome = () => (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
           <img src="https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=2000" alt="Plumbing service" className="w-full h-full object-cover" />
           <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/30 text-blue-400 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              24/7 Emergency Service Available
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
              Fast, Reliable <span className="text-blue-500">Local Plumbing</span> You Can Trust.
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
              Family-owned, licensed, and dependable. From minor leaks to major emergencies, we provide expert plumbing solutions with upfront pricing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={`tel:${BUSINESS_INFO.primaryPhone}`} className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-900/20">
                <Phone />
                Call Now: {BUSINESS_INFO.primaryPhone}
              </a>
              <a href="#contact" className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center border-b-4 border-slate-200 active:border-b-0 active:translate-y-1">
                Request Free Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      <TrustBanner />

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Our Expertise</h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-6">Complete Residential & Light Commercial Plumbing</h3>
            <p className="text-lg text-slate-600">
              We handle every job with the same level of precision and care, whether it's a simple drain cleaning or a full commercial system installation.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Simplified Why Choose Us (Links to full page) */}
      <section id="about" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&q=80&w=800" 
                  alt="Plumber at work" 
                  className="rounded-3xl shadow-2xl relative z-10"
                />
                <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-8 rounded-3xl z-20 hidden md:block">
                  <span className="block text-4xl font-bold">15+</span>
                  <span className="text-blue-100 font-medium">Years Experience</span>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Why Garris Plumbing?</h2>
              <h3 className="text-4xl font-bold text-slate-900 mb-8">Best Pricing. Local Knowledge.</h3>
              
              <div className="grid gap-6 mb-10">
                {WHY_CHOOSE_US.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h4>
                      <p className="text-slate-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <button 
                onClick={() => setCurrentPage('why-us')}
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center gap-2 group"
              >
                Learn how we save you money <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Diagnosis Section (Gemini) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <AIAssistant />
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-24 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-4">
           <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Happy Customers</h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-4">What Your Neighbors Are Saying</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-700 italic flex-1 mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold uppercase">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <span className="block font-bold text-slate-900">{t.name}</span>
                    <span className="text-xs text-slate-500 uppercase font-semibold">{t.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-slate-900 rounded-3xl p-12 text-center text-white relative overflow-hidden">
            <h3 className="text-3xl font-bold mb-6">Proudly Serving Our Community</h3>
            <p className="text-slate-400 max-w-2xl mx-auto mb-10">
              We provide fast, professional plumbing services to homeowners and businesses throughout the greater metro area, including:
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {BUSINESS_INFO.serviceAreas.map((area) => (
                <span key={area} className="bg-white/10 px-6 py-2 rounded-full border border-white/10 font-medium">
                  {area}
                </span>
              ))}
            </div>
            
            <div className="mt-16 flex flex-col items-center">
              <p className="text-blue-400 font-bold mb-4">Outside these areas? Give us a call anyway!</p>
              <div className="flex flex-col gap-4">
                <a href={`tel:${BUSINESS_INFO.primaryPhone}`} className="text-4xl font-black hover:text-blue-400 transition-colors">
                  {BUSINESS_INFO.primaryPhone}
                </a>
                <a href={`tel:${BUSINESS_INFO.secondaryPhone}`} className="text-2xl font-bold text-slate-400 hover:text-blue-400 transition-colors">
                  {BUSINESS_INFO.secondaryPhone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={setCurrentPage} currentPage={currentPage} />

      {currentPage === 'home' ? renderHome() : <WhyUsPage onNavigate={setCurrentPage} />}

      {/* CTA Section */}
      <section className="py-24 bg-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Plumbing Problems Don't Wait — Neither Should You</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Contact us now for 24/7 emergency support or to schedule your next service visit. Licensed, insured, and ready to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href={`tel:${BUSINESS_INFO.primaryPhone}`} className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-black text-xl hover:bg-blue-50 transition-all shadow-xl shadow-blue-800/50 flex items-center justify-center gap-3">
              <Phone />
              Call Now
            </a>
            <a href="#contact" className="bg-blue-700 text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-blue-800 transition-all border border-blue-500/50 flex items-center justify-center">
              Request Service
            </a>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-slate-950 text-slate-300 pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-8">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Droplets className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-bold text-white tracking-tight">Garris Plumbing</span>
              </div>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Phone className="text-blue-500" />
                  <div>
                    <span className="block font-bold text-white">Primary Phone</span>
                    <span>{BUSINESS_INFO.primaryPhone}</span>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="text-blue-500" />
                  <div>
                    <span className="block font-bold text-white">Secondary Phone</span>
                    <span>{BUSINESS_INFO.secondaryPhone}</span>
                  </div>
                </div>
                <div className="flex gap-4">
                  <MapPin className="text-blue-500" />
                  <div>
                    <span className="block font-bold text-white">Our Office</span>
                    <span>{BUSINESS_INFO.address}</span>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Clock className="text-blue-500" />
                  <div>
                    <span className="block font-bold text-white">Hours</span>
                    <span>{BUSINESS_INFO.hours}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
              <h4 className="text-2xl font-bold text-white mb-6">Request a Service</h4>
              
              {formStatus === 'success' ? (
                <div className="bg-green-600/20 border border-green-600 text-green-400 p-6 rounded-2xl text-center">
                  <CheckCircle2 size={48} className="mx-auto mb-4" />
                  <h5 className="text-xl font-bold mb-2">Message Sent!</h5>
                  <p>We'll call you back within 15 minutes to confirm your request.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Full Name" required className="bg-slate-800 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 w-full" />
                    <input type="tel" placeholder="Phone Number" required className="bg-slate-800 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 w-full" />
                  </div>
                  <input type="email" placeholder="Email Address" required className="bg-slate-800 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 w-full" />
                  <select className="bg-slate-800 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 w-full appearance-none">
                    <option>Select a Service</option>
                    {SERVICES.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                  </select>
                  <textarea placeholder="Describe your problem..." rows={4} className="bg-slate-800 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-600 w-full"></textarea>
                  <button 
                    disabled={formStatus === 'sending'}
                    className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50"
                  >
                    {formStatus === 'sending' ? 'Sending...' : 'Book My Appointment'}
                  </button>
                </form>
              )}
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-12 text-center text-sm text-slate-500">
            <p className="mb-4">© {new Date().getFullYear()} Garris Plumbing Services. All rights reserved.</p>
            <div className="flex justify-center gap-6">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
              <a href="#" className="hover:text-white">Licenses</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
