import { useState, useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform, animate } from "framer-motion";
import { Link } from "wouter";
import {
  Shield,
  Sprout,
  Percent,
  Globe,
  Users,
  Cpu,
  Package,
  CheckCircle2,
  ArrowRight,
  Quote,
  Trophy,
  Award,
  Star,
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Play,
  Apple
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// --- Components ---

function Counter({ from = 0, to, duration = 2, suffix = "" }: { from?: number, to: number, duration?: number, suffix?: string }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });

useEffect(() => {
    // FIX: If not in view or ref is missing, exit immediately.
    // This ensures all code paths are handled.
    if (!inView || !nodeRef.current) return;

    const controls = animate(from, to, {
      duration,
      onUpdate(value) {
        if (nodeRef.current) {
          nodeRef.current.textContent = Math.round(value).toString() + suffix;
        }
      },
    });

    return () => controls.stop();
  }, [from, to, duration, suffix, inView]);

  return <span ref={nodeRef}>{from}{suffix}</span>;
}

// --- Sections ---

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-accent/30 rounded-full scale-150 -translate-x-2 translate-y-2"></div>
            <span className="text-white font-bold text-xl relative z-10">E</span>
          </div>
          <span className="text-xl font-extrabold text-[#0f172a] tracking-tight">Egwafin</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Home</a>
          <a href="#about" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">About Us</a>
          <a href="#products" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Products</a>
          <a href="#services" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Services</a>
        </nav>

        <div className="hidden md:block">
          <Button className="rounded-full bg-primary hover:bg-[#155415] text-white shadow-md shadow-primary/20" data-testid="button-get-started-nav">
            Get Started
          </Button>
        </div>

        <button 
          className="md:hidden text-gray-800" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100 py-4 px-4 flex flex-col gap-4">
          <a href="#home" className="text-base font-medium text-gray-800" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#about" className="text-base font-medium text-gray-800" onClick={() => setMobileMenuOpen(false)}>About Us</a>
          <a href="#products" className="text-base font-medium text-gray-800" onClick={() => setMobileMenuOpen(false)}>Products</a>
          <a href="#services" className="text-base font-medium text-gray-800" onClick={() => setMobileMenuOpen(false)}>Services</a>
          <Button className="w-full rounded-full bg-primary mt-2" data-testid="button-get-started-mobile">Get Started</Button>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-[100dvh] pt-32 pb-20 flex items-center overflow-hidden bg-[#fbf9f2]/30">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <motion.div 
          animate={{ 
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-accent/40 blur-3xl"
        />
        <motion.div 
          animate={{ 
            y: [20, -20, 20],
            x: [10, -10, 10],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 z-10">
        <div className="grid lg:grid-cols-[55%_45%] gap-12 items-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15 }
              }
            }}
            className="max-w-2xl"
          >
            <motion.div 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm mb-6"
            >
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-xs font-medium text-gray-700">Licensed by the Central Bank of Nigeria</span>
            </motion.div>

            <motion.h1 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0f172a] leading-[1.1] mb-6 tracking-tight"
            >
              Empowering Your <span className="text-primary relative inline-block">Growth
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
                </svg>
              </span><br />
              with Tailored Financial Solutions
            </motion.h1>

            <motion.p 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl"
            >
              Discover a world of financial solutions tailored to the needs of SMEs, farmers, and entrepreneurs. Our range of products is crafted to support growth, foster innovation, and help you achieve your business ambitions with confidence.
            </motion.p>

            <motion.div 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <Button size="lg" className="rounded-full bg-primary hover:bg-[#155415] text-white px-8 h-14 text-base shadow-lg shadow-primary/25" data-testid="button-explore">
                Explore Our Products
              </Button>
              <Button size="lg" variant="outline" className="rounded-full border-primary text-primary hover:bg-primary/5 px-8 h-14 text-base" data-testid="button-contact">
                Contact Us
              </Button>
            </motion.div>

            <motion.div 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="flex items-center gap-4 pt-4 border-t border-gray-200/60"
            >
              <div className="flex -space-x-3">
                {[1,2,3,4].map((i) => (
                  <div key={i} className={`w-10 h-10 rounded-full border-2 border-[#fbf9f2] flex items-center justify-center text-xs font-bold text-white shadow-sm z-[${10-i}]`} style={{ backgroundColor: i % 2 === 0 ? '#1c6b1c' : '#38b000' }}>
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-secondary text-sm">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-bold text-[#0f172a] ml-1">4.9/5</span>
                </div>
                <span className="text-sm text-gray-500 font-medium">Trusted by 10,000+ Businesses</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block h-[600px]"
          >
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {/* Abstract Fintech Dashboard Mockup */}
              <div className="w-full max-w-[420px] bg-white rounded-3xl shadow-2xl shadow-primary/10 overflow-hidden border border-gray-100 relative z-10">
                {/* Header */}
                <div className="bg-primary p-6 text-white relative overflow-hidden">
                  <div className="absolute right-[-20px] top-[-20px] w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
                  <div className="flex justify-between items-center mb-6 relative z-10">
                    <div>
                      <div className="text-primary-foreground/80 text-sm font-medium mb-1">Total Balance</div>
                      <div className="text-3xl font-bold">₦ 2,450,000</div>
                    </div>
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <div className="w-4 h-4 bg-white rounded-sm"></div>
                    </div>
                  </div>
                  <div className="flex gap-3 relative z-10">
                    <div className="flex-1 bg-white/20 hover:bg-white/30 cursor-pointer transition-colors py-2 rounded-xl text-center text-sm font-medium backdrop-blur-sm">Transfer</div>
                    <div className="flex-1 bg-white text-primary hover:bg-white/90 cursor-pointer transition-colors py-2 rounded-xl text-center text-sm font-bold shadow-sm">Receive</div>
                  </div>
                </div>
                
                {/* Body */}
                <div className="p-6 bg-gray-50/50">
                  <div className="flex justify-between items-center mb-4">
                    <div className="font-bold text-gray-800">Recent Activity</div>
                    <div className="text-primary text-sm font-medium cursor-pointer">See all</div>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { name: 'Agricultural Loan Disbursed', date: 'Today, 10:30 AM', amt: '+ ₦ 500,000', type: 'in', icon: Sprout },
                      { name: 'Equipment Purchase', date: 'Yesterday, 2:15 PM', amt: '- ₦ 120,000', type: 'out', icon: Cpu },
                      { name: 'Client Payment', date: 'Oct 12, 09:00 AM', amt: '+ ₦ 85,000', type: 'in', icon: Users },
                    ].map((tx, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tx.type === 'in' ? 'bg-accent text-primary' : 'bg-gray-100 text-gray-600'}`}>
                            <tx.icon size={18} />
                          </div>
                          <div>
                            <div className="font-semibold text-sm text-gray-800">{tx.name}</div>
                            <div className="text-xs text-gray-500">{tx.date}</div>
                          </div>
                        </div>
                        <div className={`font-bold text-sm ${tx.type === 'in' ? 'text-primary' : 'text-gray-800'}`}>
                          {tx.amt}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -right-8 top-20 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 z-20 flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-primary">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium">Status</div>
                  <div className="text-sm font-bold text-gray-800">Loan Approved</div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -left-10 bottom-20 bg-[#0f172a] p-4 rounded-2xl shadow-xl z-20 text-white"
              >
                <div className="text-xs text-gray-400 font-medium mb-1">Growth Rate</div>
                <div className="flex items-end gap-2">
                  <span className="text-2xl font-bold text-secondary">+24%</span>
                  <svg className="w-12 h-6 text-primary" viewBox="0 0 50 20" preserveAspectRatio="none">
                    <path d="M0 20 L 10 15 L 20 18 L 30 5 L 40 10 L 50 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="py-12 bg-slate-50 border-y border-gray-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-200">
          <div className="flex flex-col items-center justify-center text-center px-4">
            <div className="text-3xl md:text-4xl font-extrabold text-primary mb-2">
              <Counter to={60} suffix="+" />
            </div>
            <div className="text-sm md:text-base font-medium text-gray-600">Team Members</div>
          </div>
          <div className="flex flex-col items-center justify-center text-center px-4">
            <div className="text-3xl md:text-4xl font-extrabold text-primary mb-2">
              <Counter to={20} suffix="L+" />
            </div>
            <div className="text-sm md:text-base font-medium text-gray-600">Naira Disbursed</div>
          </div>
          <div className="flex flex-col items-center justify-center text-center px-4">
            <div className="text-3xl md:text-4xl font-extrabold text-primary mb-2">
              <Counter to={900} suffix="cr+" />
            </div>
            <div className="text-sm md:text-base font-medium text-gray-600">Assets Managed</div>
          </div>
          <div className="flex flex-col items-center justify-center text-center px-4">
            <div className="text-3xl md:text-4xl font-extrabold text-primary mb-2">
              <Counter to={10} suffix="+" />
            </div>
            <div className="text-sm md:text-base font-medium text-gray-600">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      title: "Safe & Secure Deposits",
      desc: "Your funds are protected with enterprise-grade security and regulated by the CBN.",
      icon: Shield,
      bg: "bg-accent",
      iconColor: "text-primary"
    },
    {
      title: "Agricultural Support",
      desc: "Specialized financing designed to help farmers scale production and maximize yields.",
      icon: Sprout,
      bg: "bg-amber-100",
      iconColor: "text-secondary"
    },
    {
      title: "Competitive Interest Rates",
      desc: "Enjoy loans and savings accounts with some of the most attractive rates in the market.",
      icon: Percent,
      bg: "bg-green-100",
      iconColor: "text-primary"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Choose Better with Egwafin</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-[#0f172a]">Tailored Loans for Your Needs</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className={`w-16 h-16 rounded-2xl ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-8 h-8 ${feature.iconColor}`} />
              </div>
              <h4 className="text-xl font-bold text-[#0f172a] mb-3">{feature.title}</h4>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Ecosystem() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const cards = [
    { title: "Market Access", icon: Globe },
    { title: "Human Capital", icon: Users },
    { title: "Tech & Equipment", icon: Cpu },
    { title: "Raw Materials", icon: Package },
  ];

  return (
    <section className="py-24 bg-[#124a12]">
      <div className="container mx-auto px-4 md:px-6" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-3">Our Ecosystem</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">Empowering Your Growth Beyond Banking</h3>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              We understand that funding is just one piece of the puzzle. Our comprehensive ecosystem approach connects you with the essential resources needed to scale your business sustainably in today's competitive landscape.
            </p>
            <Button className="rounded-full bg-secondary hover:bg-[#e6a800] text-[#0f172a] font-bold px-8 h-14" data-testid="button-ecosystem-learn">
              Join Our Network
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4 md:gap-6"
          >
            {cards.map((card, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 aspect-square flex flex-col items-center justify-center text-center shadow-lg hover:-translate-y-1 transition-transform cursor-pointer group">
                <div className="w-14 h-14 rounded-full bg-accent/30 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                  <card.icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="text-base font-bold text-[#0f172a]">{card.title}</h4>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AppShowcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center lg:justify-start"
          >
            {/* Phone Mockup */}
            <div className="relative w-[300px] h-[600px] bg-gray-900 rounded-[40px] border-[8px] border-gray-900 shadow-2xl overflow-hidden z-10">
              {/* Notch */}
              <div className="absolute top-0 inset-x-0 h-6 bg-gray-900 rounded-b-xl w-40 mx-auto z-20"></div>
              
              {/* Screen */}
              <div className="absolute inset-0 bg-gray-50 overflow-hidden flex flex-col">
                <div className="bg-primary pt-12 pb-6 px-6 rounded-b-[30px] shadow-sm text-white">
                  <div className="flex justify-between items-center mb-6">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <Menu size={20} />
                    </div>
                    <div className="font-bold">Quick Loan</div>
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/20">
                      <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=e5e7eb`} alt="Avatar" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-white/80 mb-1">Available Limit</div>
                    <div className="text-3xl font-bold">₦ 5,000,000</div>
                  </div>
                </div>

                <div className="flex-1 p-6 flex flex-col gap-4">
                  <div className="bg-white rounded-2xl p-4 shadow-sm">
                    <div className="text-xs text-gray-500 mb-1">Loan Amount</div>
                    <div className="text-xl font-bold text-[#0f172a]">₦ 2,500,000</div>
                    <div className="w-full h-2 bg-gray-100 rounded-full mt-3 overflow-hidden">
                      <div className="w-1/2 h-full bg-secondary"></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-400 mt-2">
                      <span>₦ 100k</span>
                      <span>₦ 5M</span>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-4 shadow-sm">
                    <div className="flex justify-between items-center mb-3">
                      <div className="font-semibold text-sm">Duration</div>
                      <div className="text-primary font-bold text-sm">12 Months</div>
                    </div>
                    <div className="flex gap-2">
                      {['3M', '6M', '12M', '24M'].map((m, i) => (
                        <div key={i} className={`flex-1 py-2 text-center rounded-lg text-xs font-medium ${i === 2 ? 'bg-primary text-white' : 'bg-gray-50 text-gray-600'}`}>
                          {m}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto">
                    <div className="bg-primary text-white text-center py-4 rounded-2xl font-bold shadow-md">
                      Apply Now
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <motion.div 
              animate={{ y: [-15, 15, -15], rotate: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-20 -right-10 w-24 h-24 bg-accent rounded-full opacity-60 blur-xl z-0"
            />
            <motion.div 
              animate={{ y: [15, -15, 15], rotate: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-20 -left-10 w-32 h-32 bg-secondary rounded-full opacity-20 blur-xl z-0"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#0f172a] mb-6 leading-tight">Take Control of Your Money</h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Manage your accounts, apply for loans, and track your business growth right from your pocket. Our mobile banking experience is designed to be as ambitious as you are.
            </p>

            <div className="space-y-6">
              {[
                { title: "Quick & Easy Application", desc: "Apply for loans in minutes without visiting a branch." },
                { title: "Dedicated Customer Support", desc: "Get help when you need it from our dedicated local team." },
                { title: "Finances at your fingertips", desc: "Monitor transactions, manage cards, and transfer funds instantly." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1">
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-[#0f172a] mb-1">{item.title}</h4>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button className="bg-[#0f172a] hover:bg-black text-white h-14 px-6 rounded-xl flex items-center gap-2">
                <Apple className="w-6 h-6" />
                <div className="text-left flex flex-col">
                  <span className="text-[10px] leading-none opacity-80">Download on the</span>
                  <span className="text-sm font-bold leading-tight">App Store</span>
                </div>
              </Button>
              <Button className="bg-[#0f172a] hover:bg-black text-white h-14 px-6 rounded-xl flex items-center gap-2">
                <Play className="w-5 h-5" />
                <div className="text-left flex flex-col">
                  <span className="text-[10px] leading-none opacity-80">GET IT ON</span>
                  <span className="text-sm font-bold leading-tight">Google Play</span>
                </div>
              </Button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

function Products() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const products = [
    { title: "BizBoost - SME Loans", desc: "Flexible financing to restock inventory, purchase equipment, or expand operations.", icon: Package, color: "text-blue-600", bg: "bg-blue-100" },
    { title: "NomA - Agricultural Loans", desc: "Tailored credit facilities aligned with seasonal farming cycles and harvest periods.", icon: Sprout, color: "text-primary", bg: "bg-green-100" },
    { title: "MoW - Personal Finance", desc: "Quick access to funds for personal projects, education, or unexpected expenses.", icon: Users, color: "text-secondary", bg: "bg-amber-100" }
  ];

  return (
    <section id="products" className="py-24 bg-[#fbf9f2]">
      <div className="container mx-auto px-4 md:px-6" ref={ref}>
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Our Products</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-[#0f172a]">Financing that fits your vision</h3>
          </div>
          <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-white" data-testid="button-view-all-products">
            View All Products
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
            >
              <div className={`w-14 h-14 rounded-full ${product.bg} flex items-center justify-center mb-6`}>
                <product.icon className={`w-6 h-6 ${product.color}`} />
              </div>
              <h4 className="text-2xl font-bold text-[#0f172a] mb-4">{product.title}</h4>
              <p className="text-gray-600 leading-relaxed mb-8 flex-1">{product.desc}</p>
              
              <a href="#" className="inline-flex items-center gap-2 text-primary font-bold group-hover:gap-3 transition-all">
                Learn More <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const testimonials = [
    {
      name: "Oluwaseun Adeyemi",
      role: "CEO, Adeyemi Farms",
      text: "Egwafin understood the seasonal nature of my farming business. Their agricultural loan was disbursed exactly when I needed to buy fertilizers, and the repayment terms perfectly matched my harvest cycle.",
      rating: 5
    },
    {
      name: "Chiamaka Nwosu",
      role: "Owner, Chi Retail Stores",
      text: "When I needed to restock for the festive season, the quick BizBoost from Egwafin was a lifesaver. The process was straightforward, without the endless paperwork traditional banks ask for.",
      rating: 5
    },
    {
      name: "Ibrahim Hassan",
      role: "Founder, TechHub Abuja",
      text: "Partnering with Egwafin MFB gave us the capital to purchase new equipment. Their team feels like actual partners who care about our growth, not just lenders looking for interest.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6" ref={ref}>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f172a] mb-4">Happy customers are our true wealth</h2>
          <p className="text-gray-600 text-lg">Don't just take our word for it. Hear from the business owners who are growing with us.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#fbf9f2] rounded-3xl p-8 relative"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/10" />
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-8 leading-relaxed relative z-10">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold text-lg">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-[#0f172a]">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Awards() {
  return (
    <section className="py-16 bg-slate-50 border-y border-gray-100">
      <div className="container mx-auto px-4 md:px-6">
        <h3 className="text-center text-sm font-bold text-gray-400 uppercase tracking-widest mb-10">Every win inspires us for better</h3>
        <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          {[
            { icon: Trophy, label: "Best MFB 2024" },
            { icon: Award, label: "Excellence in SME" },
            { icon: Shield, label: "Most Secure 2023" },
            { icon: Star, label: "Top Customer Service" }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <item.icon className="w-10 h-10 text-primary" />
              <span className="text-sm font-bold text-gray-600">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="bg-primary pt-24 pb-0 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#124a12] rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="mb-20">
          <h3 className="text-center text-white/70 text-sm font-bold tracking-widest uppercase mb-10">Our Partners</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
            {['TechCorp', 'AgriGrowth', 'NaijaPay', 'GlobalTrade', 'FastLogistics'].map((partner, i) => (
              <div key={i} className="text-xl md:text-2xl font-black text-white">{partner}</div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-t-[40px] md:rounded-t-[60px] p-10 md:p-16 text-center max-w-4xl mx-auto shadow-2xl translate-y-1">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#0f172a] mb-6 leading-tight">Managing your finances with us is a tap away</h2>
          <p className="text-gray-600 text-lg mb-10 max-w-2xl mx-auto">Download the Egwafin MFB app today and take your banking experience anywhere you go. Fast, secure, and built for your growth.</p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="bg-[#0f172a] hover:bg-black text-white h-14 px-8 rounded-xl flex items-center gap-2 text-lg">
              <Apple className="w-6 h-6" /> App Store
            </Button>
            <Button className="bg-[#0f172a] hover:bg-black text-white h-14 px-8 rounded-xl flex items-center gap-2 text-lg">
              <Play className="w-5 h-5" /> Google Play
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0f172a] text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">E</span>
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">Egwafin MFB</span>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Licensed by the Central Bank of Nigeria. Dedicated to empowering SMEs, farmers, and entrepreneurs.
            </p>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>Plot 2, Suite 1 at Rixari Skin Secrets Plaza, Opposite American Snacks, Gado Nasco Road, Kubwa, Abuja</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary" />
                <span>08061965876</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary" />
                <span>support@egwafinmfb.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Company</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Our Products</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Legal</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Security Information</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe to our newsletter for the latest financial tips and news.</p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 h-12"
              />
              <Button className="bg-primary hover:bg-[#155415] text-white h-12 w-full" data-testid="button-subscribe">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} All Rights Reserved. Egwafin Microfinance Bank.</p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Features />
        <Ecosystem />
        <AppShowcase />
        <Products />
        <Testimonials />
        <Awards />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
