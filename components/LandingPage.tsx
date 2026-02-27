
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  Database, 
  Clock, 
  Scale, 
  Building2, 
  Landmark, 
  MessageSquare,
  Lock,
  Users,
  Search,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-orange-100 selection:text-orange-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white font-bold text-xl">P</div>
              <span className="text-xl sm:text-2xl font-black tracking-tighter uppercase">ProNRI</span>
            </div>
            <div className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-500">
              <a href="#" className="hover:text-slate-900 transition-colors">Compliance Hub</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Capabilities</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Security</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Pricing</a>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:gap-6">
            <button className="hidden sm:block text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors">Log In</button>
            <button 
              onClick={onStart}
              className="bg-brand-orange text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-200"
            >
              Start Consultation
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-b border-slate-100 overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-6 font-bold text-slate-600">
                <a href="#" className="hover:text-slate-900">Compliance Hub</a>
                <a href="#" className="hover:text-slate-900">Capabilities</a>
                <a href="#" className="hover:text-slate-900">Security</a>
                <a href="#" className="hover:text-slate-900">Pricing</a>
                <div className="pt-6 border-t border-slate-50 flex flex-col gap-4">
                  <button className="text-left hover:text-slate-900">Log In</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black leading-[0.9] tracking-tighter mb-6 sm:mb-8 text-balance">
              Your Personal <br />
              <span className="text-brand-orange">NRI</span> <br />
              Command Center
            </h1>
            <p className="text-lg sm:text-xl text-slate-500 mb-8 sm:mb-10 max-w-lg leading-relaxed font-medium">
              Real-time AI specialized in Indian Law, RBI, and FEMA regulations. No fluff, just precision compliance for the global Indian.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-10 sm:mb-12">
              <button 
                onClick={onStart}
                className="bg-brand-orange text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl font-bold text-base sm:text-lg flex items-center justify-center gap-3 hover:bg-orange-600 transition-all shadow-xl shadow-orange-200 group"
              >
                Start Free Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={onStart}
                className="bg-slate-50 text-slate-900 px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl font-bold text-base sm:text-lg flex items-center justify-center gap-3 hover:bg-slate-100 transition-all border border-slate-200"
              >
                <MessageSquare className="w-5 h-5" />
                Talk to AI Assistant
              </button>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/user${i}/100/100`}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    alt="User"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                Trusted by <span className="text-slate-900">2,500+ NRIs</span> worldwide
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square bg-slate-900 rounded-[40px] p-12 flex flex-col items-center justify-center relative overflow-hidden shadow-2xl">
              {/* Futuristic UI elements */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-0 w-full h-full border-[1px] border-white/20 rounded-[40px] m-4"></div>
                <div className="absolute top-0 left-0 w-full h-full border-[1px] border-white/10 rounded-[40px] m-8"></div>
              </div>
              
              <div className="w-full h-full border border-white/20 rounded-3xl flex flex-col items-center justify-center gap-6 relative z-10">
                <div className="w-24 h-24 border-2 border-emerald-500 rounded-2xl flex items-center justify-center">
                  <span className="text-4xl font-black text-emerald-500">AI</span>
                </div>
                <div className="text-center">
                  <h3 className="text-white font-bold tracking-widest uppercase text-sm mb-1">Interface</h3>
                  <div className="flex gap-1 justify-center">
                    {[1, 2, 3, 4, 5].map(i => (
                      <div key={i} className="w-1 h-4 bg-emerald-500/50 rounded-full"></div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Card */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-8 -left-8 bg-brand-orange p-6 rounded-3xl shadow-2xl max-w-[280px] border-4 border-white"
              >
                <p className="text-white font-bold text-sm leading-snug">
                  "How do I repatriate sales proceeds of an inherited property under FEMA?"
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="bg-slate-900 py-20 sm:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black text-white mb-6 sm:mb-8 tracking-tighter">
              The "No Monkey Business" Guarantee
            </h2>
            <p className="text-lg sm:text-xl text-slate-400 leading-relaxed">
              Unlike generic AI that browses the messy web, ProNRI is grounded specifically in <span className="text-white font-bold underline decoration-brand-orange underline-offset-4">official government gazettes</span>, <span className="text-white font-bold underline decoration-brand-orange underline-offset-4">RBI circulars</span>, and <span className="text-white font-bold underline decoration-brand-orange underline-offset-4">FEMA statutes</span>. Our RAG architecture ensures 100% accuracy for NRI compliance.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12">
            {[
              { icon: Zap, title: "Zero Hallucinations", desc: "Every response is cross-referenced with active legal statutes." },
              { icon: Database, title: "Official Legal Datasets", desc: "Direct integration with government regulatory feeds." },
              { icon: Clock, title: "Real-time Policy Sync", desc: "Updated within minutes of new Master Directions." }
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 rounded-xl flex items-center justify-center text-brand-orange shrink-0">
                  <item.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base sm:text-lg mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-20 sm:py-32 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter mb-4">Core Capabilities</h2>
            <p className="text-slate-500 font-medium px-4">Everything you need to manage your Indian assets and legal compliance from anywhere in the world.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Clock, title: "Real-time RBI Updates", desc: "Stay ahead of central bank mandates with instant analysis of new Master Directions." },
              { icon: ShieldCheck, title: "FEMA Compliance", desc: "Navigate foreign exchange laws safely with automated guardrails for every transaction." },
              { icon: Building2, title: "Property Engine", desc: "Simplify moving funds from property sales back overseas with step-by-step guidance." },
              { icon: Landmark, title: "Banking Intelligence", desc: "Optimize your NRO, NRE, and FCNR accounts for maximum tax efficiency and liquidity." }
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 sm:p-8 rounded-[32px] border border-slate-100 hover:shadow-xl transition-all group">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-brand-orange mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Hub Section */}
      <section className="py-20 sm:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter mb-6">Live Interactive Hub</h2>
            <p className="text-lg sm:text-xl text-slate-500 mb-8 sm:mb-10 leading-relaxed">
              Experience the power of real-time legal streaming. Our hub monitors policy changes every minute to keep you compliant.
            </p>
            
            <div className="space-y-4 mb-8 sm:mb-10">
              {[
                { type: "LIVE STREAM", title: "New RBI circular on LRS remittances (A.P. DIR Series)", time: "2m ago" },
                { type: "ANALYSIS", title: "Updated tax-treaty (DTAA) summary for USA-India", time: "14m ago" }
              ].map((item, i) => (
                <div key={i} className="bg-slate-50 p-5 sm:p-6 rounded-2xl flex items-center justify-between border border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shrink-0"></div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.type}</span>
                        <span className="text-[10px] text-slate-400 font-bold">{item.time}</span>
                      </div>
                      <h4 className="font-bold text-slate-800 text-sm sm:text-base">{item.title}</h4>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 shrink-0" />
                </div>
              ))}
            </div>

            <a href="#" className="text-brand-orange font-bold flex items-center gap-2 hover:gap-3 transition-all text-sm sm:text-base">
              Explore the Full Compliance Hub <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          <div className="relative">
            <div className="aspect-video bg-slate-100 rounded-[32px] sm:rounded-[40px] overflow-hidden shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000" 
                className="w-full h-full object-cover opacity-50"
                alt="Office"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <div className="bg-white/90 backdrop-blur-md p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-xl border border-white/20 w-full max-w-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white font-bold text-xs">P</div>
                    <span className="font-black uppercase tracking-tighter text-sm">Compliance Data</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 w-full bg-slate-200 rounded-full"></div>
                    <div className="h-2 w-2/3 bg-slate-200 rounded-full"></div>
                    <div className="h-2 w-3/4 bg-slate-200 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 sm:py-32 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tighter mb-10 sm:mb-12">Enterprise-Grade Trust</h2>
            <div className="grid sm:grid-cols-2 gap-8 sm:gap-10">
              {[
                { icon: CheckCircle2, title: "Legal Grounding", desc: "All AI responses are cross-referenced with active legal statutes." },
                { icon: Lock, title: "ISO 27001 Certified", desc: "Your data is encrypted and managed with bank-level security." },
                { icon: Building2, title: "Shanhira Tech Venture", desc: "Backed by a global leader in NRI financial technology." },
                { icon: Users, title: "Human Oversight", desc: "Complex queries are routed to senior legal experts for review." }
              ].map((item, i) => (
                <div key={i}>
                  <item.icon className="w-7 h-7 sm:w-8 sm:h-8 text-brand-orange mb-4" />
                  <h3 className="font-bold text-base sm:text-lg mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2 aspect-square bg-white rounded-[32px] sm:rounded-[40px] overflow-hidden shadow-2xl border border-slate-100">
            <img 
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1000" 
              className="w-full h-full object-cover"
              alt="Modern Office"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 sm:py-32 px-4 sm:px-6 bg-brand-orange">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black text-white mb-6 sm:mb-8 tracking-tighter">
            Ready to take command of your NRI compliance?
          </h2>
          <p className="text-lg sm:text-xl text-white/80 mb-10 sm:mb-12 font-medium">
            Join thousands of NRIs who trust ProNRI for accurate, real-time legal intelligence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button 
              onClick={onStart}
              className="bg-white text-brand-orange px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-bold text-lg sm:text-xl hover:bg-slate-50 transition-all shadow-2xl"
            >
              Start Free Consultation
            </button>
            <button 
              onClick={onStart}
              className="bg-slate-900 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-bold text-lg sm:text-xl hover:bg-slate-800 transition-all shadow-2xl"
            >
              Talk to AI Assistant
            </button>
          </div>
          <p className="text-white/60 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
            No credit card required. Cancel anytime.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 pt-16 sm:pt-24 pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-12 mb-16 sm:mb-20">
            <div className="sm:col-span-2">
              <div className="flex items-center gap-2 mb-6 text-white">
                <div className="w-10 h-10 bg-brand-orange rounded-xl flex items-center justify-center font-bold text-xl">P</div>
                <span className="text-xl sm:text-2xl font-black tracking-tighter uppercase">ProNRI</span>
              </div>
              <p className="text-slate-400 max-w-xs leading-relaxed mb-8 text-sm sm:text-base">
                The world's first AI-driven compliance engine for the Global Indian diaspora.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-[10px] sm:text-xs">Product</h4>
              <ul className="space-y-4 text-slate-400 text-xs sm:text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Compliance Hub</a></li>
                <li><a href="#" className="hover:text-white transition-colors">AI Assistant</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API Access</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-[10px] sm:text-xs">Company</h4>
              <ul className="space-y-4 text-slate-400 text-xs sm:text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-[10px] sm:text-xs">Support</h4>
              <ul className="space-y-4 text-slate-400 text-xs sm:text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Expert Consultation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
            <p className="text-slate-500 text-[10px] sm:text-xs font-bold">
              © 2026 ProNRI by ShanHira Tech. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-slate-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
