
import React from 'react';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">P</div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">ProNRI</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
          <button 
            onClick={(e) => scrollToSection(e, 'about')} 
            className="hover:text-blue-600 transition-colors cursor-pointer outline-none"
          >
            About
          </button>
          <button 
            onClick={(e) => scrollToSection(e, 'mission')} 
            className="hover:text-blue-600 transition-colors cursor-pointer outline-none"
          >
            Mission
          </button>
          <button 
            onClick={(e) => scrollToSection(e, 'contact')} 
            className="hover:text-blue-600 transition-colors cursor-pointer outline-none"
          >
            Contact
          </button>
        </div>
        <button 
          onClick={onStart}
          className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
        >
          Start Consult
        </button>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-white to-slate-50 border-b border-slate-100">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-700 text-xs font-bold rounded-full mb-6 uppercase tracking-widest">Powered by Shanhira Tech</span>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
            Indian Regulations, <span className="text-blue-600 underline decoration-blue-200 underline-offset-8">Simplified</span> for NRIs.
          </h1>
          <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
            The world's first AI compliance engine synced with real-time RBI, Income Tax, and FEMA regulations specifically for the Global Indian.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={onStart}
              className="px-8 py-4 bg-slate-900 text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl"
            >
              Consult ProNRI AI
            </button>
            <button 
              onClick={(e) => scrollToSection(e, 'about')}
              className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all cursor-pointer"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white scroll-mt-20">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Expertise Redefined</h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              Navigating Indian bureaucracy and legal landscapes from thousands of miles away is a challenge. ProNRI leverages advanced AI and real-time grounding to bridge the gap between NRIs and the latest regulatory updates.
            </p>
            <div className="space-y-4">
              {['Real-time RBI & FEMA Updates', 'Specialized NRE/NRO/FCNR Banking Intelligence', 'NRI Property Acquisition & Sale Compliance'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                  </div>
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-100 rounded-3xl h-80 flex items-center justify-center border-2 border-dashed border-slate-300">
             <div className="text-slate-400 text-center p-8">
               <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
               <p className="font-semibold text-slate-500">Compliance Hub</p>
               <p className="text-sm">Real-time Data Streaming Active</p>
             </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section id="mission" className="py-20 px-6 bg-slate-900 text-white scroll-mt-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 italic">"To ensure no NRI feels like a stranger in their own legal homeland."</h2>
          <p className="text-xl text-slate-400 leading-relaxed">
            Our mission is to democratize high-end Indian legal compliance. By utilizing cutting-edge AI, we empower millions of Global Indians to manage their Indian assets with the same ease as local citizens, ensuring transparency and absolute compliance with national laws.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-slate-50 scroll-mt-20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Contact Our Parent Venture</h2>
          <p className="text-slate-600 mb-8">Developed and Managed by</p>
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-2xl font-bold text-blue-600 mb-2">ShanHira Tech Ventures</h3>
            <p className="text-slate-500 mb-6">Regulated FinTech & Compliance Solutions</p>
            <div className="flex flex-col gap-3 text-slate-700 font-medium">
              <p>📍 Amsterdam, Netherlands</p>
              <p>📧 contact@shanhira.tech</p>
              <p>🌐 www.shanhira.tech</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-12 px-6 border-t border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-[10px] font-bold">P</div>
              <span className="text-lg font-bold text-slate-900">ProNRI</span>
            </div>
            <p className="text-slate-400 text-xs">© 2026 ProNRI. All rights reserved.</p>
          </div>
          <div className="flex gap-8 text-xs font-bold text-slate-500 uppercase tracking-widest">
            <span className="cursor-default">Privacy</span>
            <span className="cursor-default">Terms</span>
            <span className="cursor-default">Compliance</span>
          </div>
          <div className="text-slate-400 text-[10px] text-center md:text-right">
            Designed for the Global Indian Diaspora.<br/>
            Project by Shanhira Tech Ventures.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
