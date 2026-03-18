import { motion, AnimatePresence } from 'motion/react';
import { 
  Truck, 
  TrendingUp, 
  ShieldCheck, 
  Clock, 
  Phone, 
  MessageSquare, 
  ChevronRight, 
  Star, 
  CheckCircle2, 
  MapPin,
  FileText,
  DollarSign,
  X,
  Menu
} from 'lucide-react';
import { useState, useEffect } from 'react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-accent-blue rounded-lg flex items-center justify-center shadow-lg shadow-accent-blue/20">
            <Truck className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter">KEEP<span className="text-accent-blue">DISPATCHIN</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium text-sm uppercase tracking-widest">
          <a href="#services" className="hover:text-accent-blue transition-colors">Services</a>
          <a href="#why-us" className="hover:text-accent-blue transition-colors">Why Us</a>
          <a href="#how-it-works" className="hover:text-accent-blue transition-colors">Process</a>
          <a href="#testimonials" className="hover:text-accent-blue transition-colors">Reviews</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="tel:+18005550199" className="flex items-center gap-2 font-bold hover:text-accent-blue transition-colors">
            <Phone size={18} />
            (800) 555-0199
          </a>
          <button className="btn-primary btn-cta text-sm py-3 px-6">
            GET STARTED
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(true)}>
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed inset-0 bg-primary z-[60] p-8 flex flex-col"
          >
            <div className="flex justify-end">
              <button onClick={() => setMobileMenuOpen(false)}><X size={32} /></button>
            </div>
            <div className="flex flex-col gap-8 mt-12 text-3xl font-bold">
              <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
              <a href="#why-us" onClick={() => setMobileMenuOpen(false)}>Why Us</a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>Process</a>
              <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
              <a href="tel:+18005550199" className="text-accent-blue">(800) 555-0199</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent-blue/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent-purple/20 rounded-full blur-[120px] animate-pulse delay-1000" />
        
        {/* Simulated Highway Lines */}
        <div className="absolute bottom-0 left-0 right-0 h-[40vh] bg-gradient-to-t from-primary to-transparent opacity-50" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full perspective-[1000px]">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200%] h-full bg-[linear-gradient(90deg,transparent_49%,rgba(255,255,255,0.05)_50%,transparent_51%)] bg-[length:100px_100%] rotate-x-[60deg] origin-bottom" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-accent-blue text-sm font-bold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-blue"></span>
            </span>
            LIMITED SLOTS AVAILABLE FOR NEW CARRIERS
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-6">
            Stop Driving Empty. <br />
            <span className="gradient-text">Start Earning More</span> <br />
            Per Mile.
          </h1>
          
          <p className="text-xl text-white/60 mb-10 max-w-xl leading-relaxed">
            Professional truck dispatch services that keep your wheels moving and your profits growing. We negotiate the highest rates so you can focus on the road.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button className="btn-primary btn-cta flex items-center justify-center gap-2">
              GET STARTED NOW <ChevronRight size={20} />
            </button>
            <button className="btn-primary btn-outline flex items-center justify-center gap-2">
              BOOK FREE CONSULTATION
            </button>
          </div>

          <div className="flex flex-wrap gap-8 opacity-70">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-accent-blue" size={20} />
              <span className="text-sm font-semibold uppercase tracking-wider">Serving USA Truckers</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="text-accent-blue" size={20} />
              <span className="text-sm font-semibold uppercase tracking-wider">24/7 Support</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="text-accent-blue" size={20} />
              <span className="text-sm font-semibold uppercase tracking-wider">Top Paying Loads</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 glass rounded-3xl p-4 shadow-2xl overflow-hidden">
            <img 
              src="https://picsum.photos/seed/trucking/800/1000" 
              alt="Modern Truck" 
              className="rounded-2xl w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
            
            {/* Floating Stats Card */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute bottom-8 left-8 right-8 glass p-6 rounded-2xl border-accent-blue/30"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-1">Average Weekly Gross</p>
                  <p className="text-3xl font-black text-cta-green">$7,500+</p>
                </div>
                <div className="text-right">
                  <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-1">Loads Booked Today</p>
                  <p className="text-3xl font-black">142</p>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent-blue/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent-purple/10 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Dry Van Dispatching",
      desc: "Maximum volume and consistent freight for your dry van trailers across all 48 states.",
      icon: <Truck className="w-8 h-8" />,
      color: "from-blue-500/20 to-blue-600/20"
    },
    {
      title: "Reefer Dispatching",
      desc: "High-paying temperature-controlled loads with 24/7 monitoring and strict compliance.",
      icon: <Clock className="w-8 h-8" />,
      color: "from-cyan-500/20 to-cyan-600/20"
    },
    {
      title: "Flatbed Dispatching",
      desc: "Specialized equipment needs specialized dispatchers. We find the heavy hauls that pay.",
      icon: <ShieldCheck className="w-8 h-8" />,
      color: "from-orange-500/20 to-orange-600/20"
    },
    {
      title: "Power Only Dispatch",
      desc: "Just the tractor? No problem. We keep your power unit moving with drop-and-hook loads.",
      icon: <TrendingUp className="w-8 h-8" />,
      color: "from-purple-500/20 to-purple-600/20"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-accent-blue font-bold tracking-widest uppercase mb-4">Our Expertise</h2>
          <p className="text-4xl md:text-5xl font-black mb-6">Dispatching For Every Need</p>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            We specialize in the most profitable segments of the US trucking industry. Our dedicated dispatchers know your equipment inside and out.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className={`p-8 rounded-3xl glass border-white/5 flex flex-col h-full bg-gradient-to-br ${s.color}`}
            >
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-accent-blue">
                {s.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{s.title}</h3>
              <p className="text-white/60 mb-8 flex-grow">{s.desc}</p>
              <button className="flex items-center gap-2 text-sm font-bold text-accent-blue hover:gap-4 transition-all">
                LEARN MORE <ChevronRight size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyUs = () => {
  const benefits = [
    { title: "Highest Paying Loads", desc: "We don't just find loads; we find the BEST loads using advanced market analytics.", icon: <DollarSign /> },
    { title: "No Forced Dispatch", desc: "You are the boss. You choose where you go and when you work. No pressure, ever.", icon: <CheckCircle2 /> },
    { title: "24/7 Dedicated Support", desc: "Your dispatcher is always a call away, handling issues while you're on the road.", icon: <Phone /> },
    { title: "Rate Negotiation Experts", desc: "We fight for every cent. Our dispatchers are trained negotiators who know broker tactics.", icon: <TrendingUp /> },
    { title: "Paperwork Handling", desc: "Focus on driving. We handle all the carrier packets, BOLs, and invoicing for you.", icon: <FileText /> },
    { title: "Broker Credit Checks", desc: "Never worry about getting paid. We vet every broker before you pick up a load.", icon: <ShieldCheck /> }
  ];

  return (
    <section id="why-us" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.05)_0%,transparent_70%)]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-accent-blue font-bold tracking-widest uppercase mb-4">Why KeepDispatchin?</h2>
            <p className="text-4xl md:text-5xl font-black mb-8 leading-tight">
              We Treat Your Truck <br />
              <span className="text-white/40">Like It's Our Own.</span>
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {benefits.map((b, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-blue/10 flex items-center justify-center text-accent-blue">
                    {b.icon}
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">{b.title}</h4>
                    <p className="text-sm text-white/50 leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="glass rounded-[40px] p-8 relative z-10">
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-cta-green/20 flex items-center justify-center text-cta-green">
                      <DollarSign size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white/40 uppercase">Market Average</p>
                      <p className="font-bold">$2.45 / mile</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-white/40 uppercase">Our Average</p>
                    <p className="font-bold text-cta-green">$3.15 / mile</p>
                  </div>
                </div>

                <div className="p-6 bg-accent-blue/10 rounded-2xl border border-accent-blue/20">
                  <p className="text-sm font-bold mb-4">LIVE LOAD BOARD ACTIVITY</p>
                  <div className="space-y-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="flex items-center justify-between text-xs py-2 border-b border-white/5 last:border-0">
                        <span className="text-white/60">Chicago, IL → Dallas, TX</span>
                        <span className="font-bold text-accent-blue">$4,200 booked</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button className="w-full btn-primary btn-cta py-4">
                  SEE HOW MUCH YOU CAN EARN
                </button>
              </div>
            </div>
            {/* Background Glow */}
            <div className="absolute -inset-4 bg-accent-blue/20 blur-3xl -z-10 rounded-[40px]" />
          </div>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { title: "Sign Up", desc: "Quick onboarding. Send us your MC authority and insurance.", icon: "01" },
    { title: "We Find Loads", desc: "Your dedicated dispatcher finds the best loads based on your preferences.", icon: "02" },
    { title: "Drive & Get Paid", desc: "You focus on the road. We handle the rest. Get paid fast.", icon: "03" }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-accent-blue font-bold tracking-widest uppercase mb-4">The Process</h2>
          <p className="text-4xl md:text-5xl font-black mb-6">3 Simple Steps to Freedom</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-white/10 -translate-y-1/2 z-0" />
          
          {steps.map((s, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full glass border-accent-blue/50 flex items-center justify-center text-3xl font-black text-accent-blue mb-8 shadow-xl shadow-accent-blue/10">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
              <p className="text-white/50 max-w-xs">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "John Miller", role: "Owner-Operator", text: "Since joining KeepDispatchin, my weekly gross has increased by 30%. They actually care about my home time.", img: "https://picsum.photos/seed/driver1/100/100" },
    { name: "Sarah Jenkins", role: "Fleet Owner (3 Trucks)", text: "Managing 3 trucks was a nightmare until I found this team. They handle everything. My drivers are happy, and so am I.", img: "https://picsum.photos/seed/driver2/100/100" },
    { name: "Mike Ross", role: "Flatbed Driver", text: "Best rates in the industry. They negotiated a load for me last week that was $1,000 above the market average.", img: "https://picsum.photos/seed/driver3/100/100" }
  ];

  return (
    <section id="testimonials" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-accent-blue font-bold tracking-widest uppercase mb-4">Social Proof</h2>
            <p className="text-4xl md:text-5xl font-black">Trusted By 500+ Carriers Across The USA</p>
          </div>
          <div className="flex items-center gap-4 glass px-6 py-4 rounded-2xl">
            <div className="flex text-cta-orange">
              {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="currentColor" />)}
            </div>
            <span className="font-bold">4.9/5 Rating</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className="glass p-8 rounded-3xl border-white/5 relative"
            >
              <div className="flex items-center gap-4 mb-6">
                <img src={r.img} alt={r.name} className="w-14 h-14 rounded-full object-cover border-2 border-accent-blue" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold">{r.name}</h4>
                  <p className="text-xs text-white/40 uppercase font-bold tracking-widest">{r.role}</p>
                </div>
              </div>
              <p className="text-white/70 italic leading-relaxed">"{r.text}"</p>
              <div className="absolute top-8 right-8 text-accent-blue/20">
                <MessageSquare size={40} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LeadForm = () => {
  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-cta-green font-bold tracking-widest uppercase mb-4">Ready to Grow?</h2>
          <p className="text-5xl md:text-6xl font-black mb-8">Let's Get Your <br /> Wheels Turning.</p>
          <p className="text-xl text-white/60 mb-12 max-w-lg">
            Fill out the form and one of our senior dispatchers will reach out within 15 minutes to discuss your goals.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-accent-blue">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-white/40 uppercase">Call Us Directly</p>
                <p className="text-xl font-bold">(800) 555-0199</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-cta-green">
                <MessageSquare size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-white/40 uppercase">WhatsApp Support</p>
                <p className="text-xl font-bold">Chat with an Expert</p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass p-8 md:p-12 rounded-[40px] border-white/10 shadow-2xl relative">
          <div className="absolute -top-6 -right-6 bg-cta-orange text-black font-black px-6 py-2 rounded-full rotate-12 shadow-lg">
            LIMITED SLOTS!
          </div>
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase ml-2">Full Name</label>
                <input type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-blue transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase ml-2">Phone Number</label>
                <input type="tel" placeholder="(555) 000-0000" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-blue transition-colors" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase ml-2">Email Address</label>
              <input type="email" placeholder="john@example.com" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-blue transition-colors" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase ml-2">Truck Type</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-blue transition-colors appearance-none">
                  <option className="bg-primary">Dry Van</option>
                  <option className="bg-primary">Reefer</option>
                  <option className="bg-primary">Flatbed</option>
                  <option className="bg-primary">Power Only</option>
                  <option className="bg-primary">Box Truck</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase ml-2">MC Number</label>
                <input type="text" placeholder="MC# 123456" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-blue transition-colors" />
              </div>
            </div>

            <button className="w-full btn-primary btn-cta py-5 text-lg shadow-cta-green/20">
              START EARNING MORE TODAY
            </button>
            
            <p className="text-center text-xs text-white/30">
              By submitting, you agree to our Terms of Service and Privacy Policy.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent-blue rounded-lg flex items-center justify-center">
                <Truck className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-black tracking-tighter">KEEP<span className="text-accent-blue">DISPATCHIN</span></span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              The #1 premium truck dispatch service in the USA. We help owner-operators and small fleets maximize their revenue through expert negotiation and dedicated support.
            </p>
            <div className="flex gap-4">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-accent-blue cursor-pointer transition-colors">
                  <TrendingUp size={18} />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Services</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Dry Van Dispatching</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Reefer Dispatching</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Flatbed Dispatching</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Power Only Dispatch</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Box Truck Dispatch</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Carrier Onboarding</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Broker Credit Check</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Contact Info</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent-blue shrink-0" />
                <span>123 Logistics Way, Ste 500<br />Chicago, IL 60601</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-accent-blue shrink-0" />
                <span>(800) 555-0199</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageSquare size={18} className="text-accent-blue shrink-0" />
                <span>support@keepdispatchin.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/20 text-xs font-bold uppercase tracking-widest">
          <p>© 2026 KEEP DISPATCHIN LLC. ALL RIGHTS RESERVED.</p>
          <p>DESIGNED FOR HIGH PERFORMANCE</p>
        </div>
      </div>
    </footer>
  );
};

const ChatWidget = () => {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass p-4 rounded-2xl shadow-2xl max-w-[200px] hidden md:block"
      >
        <p className="text-xs font-bold mb-1">Dispatcher Online</p>
        <p className="text-[10px] text-white/50 leading-tight">"Hey! Need help finding a high-paying load? Chat with us now."</p>
      </motion.div>
      <button className="w-16 h-16 bg-cta-green text-black rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform">
        <MessageSquare size={32} />
      </button>
    </div>
  );
};

const ExitIntentPopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleMouseOut = (e: MouseEvent) => {
      if (e.clientY < 0 && !localStorage.getItem('exit_intent_shown')) {
        setShow(true);
        localStorage.setItem('exit_intent_shown', 'true');
      }
    };
    document.addEventListener('mouseout', handleMouseOut);
    return () => document.removeEventListener('mouseout', handleMouseOut);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShow(false)} />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative z-10 glass max-w-lg w-full p-12 rounded-[40px] text-center border-accent-blue/50"
      >
        <button onClick={() => setShow(false)} className="absolute top-6 right-6 text-white/40 hover:text-white"><X /></button>
        <div className="w-20 h-20 bg-accent-blue/20 rounded-full flex items-center justify-center mx-auto mb-8 text-accent-blue">
          <Clock size={40} />
        </div>
        <h3 className="text-4xl font-black mb-4">Wait! Don't Leave Empty.</h3>
        <p className="text-white/60 mb-8">Get a free load market analysis for your specific route before you go. No strings attached.</p>
        <button className="w-full btn-primary btn-cta py-4 mb-4">GET FREE ANALYSIS</button>
        <button onClick={() => setShow(false)} className="text-sm font-bold text-white/30 hover:text-white transition-colors uppercase tracking-widest">No thanks, I'm happy with low rates</button>
      </motion.div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="bg-primary selection:bg-accent-blue/30">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <HowItWorks />
        <Testimonials />
        <LeadForm />
      </main>
      <Footer />
      <ChatWidget />
      <ExitIntentPopup />
      
      {/* Sticky Mobile CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 z-50 bg-gradient-to-t from-black to-transparent">
        <button className="w-full btn-primary btn-cta py-4 shadow-2xl flex items-center justify-center gap-2">
          <Phone size={20} /> CALL FOR LOADS NOW
        </button>
      </div>
    </div>
  );
}
