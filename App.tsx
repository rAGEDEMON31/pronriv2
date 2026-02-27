
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message } from './types';
import { INITIAL_MESSAGE } from './constants';
import { geminiService } from './services/geminiService';
import MessageBubble from './components/MessageBubble';
import FAQGrid from './components/FAQGrid';
import LandingPage from './components/LandingPage';
import { 
  MessageSquare, 
  History, 
  ShieldCheck, 
  TrendingUp, 
  Crown, 
  ChevronRight,
  LogOut,
  Send,
  Search,
  Menu,
  X,
  LayoutDashboard
} from 'lucide-react';

type View = 'landing' | 'chat';

const App: React.FC = () => {
  const [view, setView] = useState<View>('landing');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial',
      role: 'assistant',
      content: INITIAL_MESSAGE,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showFAQ, setShowFAQ] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Mock user for UI purposes
  const mockUser = {
    displayName: 'Guest User',
    photoURL: 'https://picsum.photos/seed/guest/100/100'
  };

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, []);

  useEffect(() => {
    if (view === 'chat') {
      scrollToBottom();
    }
  }, [messages, isLoading, scrollToBottom, view]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    setShowFAQ(false);

    try {
      const history = messages.slice(1).map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user' as any,
        parts: [{ text: msg.content }]
      }));

      const response = await geminiService.sendMessage(text, history);

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        groundingLinks: response.groundingLinks,
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm sorry, I encountered an error connecting to the regulatory feed. Please try again later.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  if (view === 'landing') {
    return <LandingPage onStart={() => setView('chat')} />;
  }

  return (
    <div className="flex h-screen bg-white overflow-hidden font-sans relative">
      {/* Sidebar Overlay for Mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-30 lg:hidden transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'translate-x-0 w-72' : '-translate-x-full w-0 lg:w-0'
        } fixed lg:relative transition-all duration-300 bg-slate-50 border-r border-slate-100 flex flex-col z-40 h-full overflow-hidden`}
      >
        <div 
          onClick={() => {
            setView('landing');
            if (window.innerWidth < 1024) setIsSidebarOpen(false);
          }}
          className="p-6 flex items-center gap-3 mb-8 cursor-pointer hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white font-bold text-xl shrink-0">P</div>
          <span className="text-xl font-black tracking-tighter uppercase">ProNRI AI</span>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-white border border-slate-100 rounded-xl text-slate-900 font-bold text-sm shadow-sm">
            <MessageSquare className="w-5 h-5 text-brand-orange" />
            Consultation
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-white hover:text-slate-900 rounded-xl font-bold text-sm transition-all group">
            <History className="w-5 h-5 group-hover:text-brand-orange" />
            History
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-white hover:text-slate-900 rounded-xl font-bold text-sm transition-all group">
            <ShieldCheck className="w-5 h-5 group-hover:text-brand-orange" />
            Compliance Tracker
          </button>
          
          <div className="pt-8 pb-4">
            <span className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Recent Sessions</span>
          </div>
          <button className="w-full flex items-center justify-between px-4 py-3 text-slate-500 hover:bg-white hover:text-slate-900 rounded-xl font-bold text-sm transition-all group">
            <span className="truncate">Mumbai Property Sale</span>
            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100" />
          </button>
        </nav>

        <div className="p-4 space-y-4">
          <div className="bg-slate-900 rounded-2xl p-5 relative overflow-hidden group cursor-pointer">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Crown className="w-4 h-4 text-brand-orange" />
                <span className="text-xs font-black text-white uppercase tracking-widest">Upgrade to Pro</span>
              </div>
              <p className="text-[10px] text-slate-400 font-bold mb-4">Get priority legal review & unlimited queries.</p>
              <button className="w-full bg-brand-orange text-white py-2 rounded-lg text-xs font-bold hover:bg-orange-600 transition-all">
                Upgrade Now
              </button>
            </div>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-brand-orange/10 rounded-full blur-2xl group-hover:bg-brand-orange/20 transition-all"></div>
          </div>

          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <img src={mockUser.photoURL} className="w-8 h-8 rounded-full border border-slate-200" alt="Avatar" />
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-900 truncate max-w-[100px]">{mockUser.displayName}</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Free Plan</span>
              </div>
            </div>
            <button 
              onClick={() => setView('landing')}
              className="p-2 text-slate-400 hover:text-red-500 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
          
          <div className="px-2 pt-2 border-t border-slate-100">
             <div className="flex items-center gap-1.5 opacity-50 grayscale hover:grayscale-0 transition-all cursor-default">
               <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">By</span>
               <span className="text-[9px] text-slate-900 font-black uppercase tracking-widest">Shanhira Tech Venture</span>
             </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative bg-white w-full min-w-0 overflow-x-hidden">
        {/* Header */}
        <header className="h-16 sm:h-20 border-b border-slate-100 px-4 sm:px-8 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-3 sm:gap-6">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-50 rounded-lg transition-colors text-slate-400"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-[8px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest truncate max-w-[120px] sm:max-w-none">Regulatory Feed Active</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-2 sm:px-3 py-1 sm:py-1.5 bg-slate-50 rounded-full border border-slate-100">
              <ShieldCheck className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500" />
              <span className="text-[8px] sm:text-[10px] font-bold text-slate-600 uppercase tracking-widest">FEMA 2024</span>
            </div>
          </div>
        </header>

        {/* Chat Area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-4 sm:px-8 py-8 sm:py-12"
        >
          <div className="max-w-4xl mx-auto w-full">
            {showFAQ && (
              <div className="mb-12 sm:mb-16">
                <div className="text-center mb-8 sm:mb-12">
                  <h2 className="text-3xl sm:text-4xl font-black tracking-tighter text-slate-900 mb-4">ProNRI AI Assistant</h2>
                  <p className="text-sm sm:text-base text-slate-500 font-medium max-w-lg mx-auto leading-relaxed">
                    Hello! I am your specialized ProNRI AI Assistant. I provide answers strictly based on the latest <span className="text-slate-900 font-bold">Indian Law, RBI, and FEMA regulations</span> for NRIs.
                  </p>
                </div>
                
                <FAQGrid onSelect={handleSendMessage} />

                <div className="mt-8 sm:mt-12 p-6 sm:p-8 bg-slate-900 rounded-[24px] sm:rounded-[32px] relative overflow-hidden group">
                  <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
                    <div className="text-center md:text-left">
                      <span className="text-[10px] font-black text-brand-orange uppercase tracking-[0.2em] mb-2 block">Legal Insight</span>
                      <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight mb-2">Comprehensive FEMA Library</h3>
                      <p className="text-slate-400 text-xs sm:text-sm font-medium">Our AI is trained on 15,000+ pages of RBI circulars and FEMA legal documentation.</p>
                    </div>
                    <button className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold text-sm hover:bg-slate-50 transition-all shrink-0 w-full md:w-auto">
                      Browse Library
                    </button>
                  </div>
                  <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-orange/20 transition-all"></div>
                </div>
              </div>
            )}

            <div className="space-y-6 sm:space-y-8">
              {messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
              ))}
              {isLoading && (
                <div className="flex items-start gap-3 sm:gap-4 animate-pulse">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-300 font-bold text-xs sm:text-base">P</div>
                  <div className="bg-slate-50 p-4 sm:p-6 rounded-2xl rounded-tl-none border border-slate-100 w-32 sm:w-48 h-12 sm:h-16"></div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 sm:p-8 bg-white border-t border-slate-50">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 px-2">
              <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-slate-200 rounded-full flex items-center justify-center">
                <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-slate-200 rounded-full"></div>
              </div>
              <span className="text-[8px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest truncate">Legal Guardrail: Specialized NRI legal & financial queries only.</span>
            </div>

            <form onSubmit={handleFormSubmit} className="relative group">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about FEMA, RBI rules..."
                className="w-full py-4 sm:py-6 pl-5 sm:pl-8 pr-24 sm:pr-32 bg-slate-50 border border-slate-100 rounded-[16px] sm:rounded-[24px] focus:outline-none focus:ring-4 focus:ring-brand-orange/5 focus:border-brand-orange/30 text-slate-900 font-medium placeholder:text-slate-300 transition-all text-sm sm:text-lg shadow-sm"
                disabled={isLoading}
              />
              <div className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 sm:gap-2">
                <button 
                  type="button"
                  className="hidden sm:block p-3 text-slate-300 hover:text-slate-500 transition-colors"
                >
                  <Search className="w-5 h-5" />
                </button>
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-bold transition-all ${
                    !inputValue.trim() || isLoading 
                    ? 'bg-slate-200 text-slate-400' 
                    : 'bg-slate-900 text-white hover:bg-slate-800 shadow-xl shadow-slate-200'
                  }`}
                >
                  <span className="text-xs sm:text-sm">Send</span>
                  <Send className="w-3 h-3 sm:w-4 sm:h-4" />
                </button>
              </div>
            </form>
            
            <p className="text-center mt-4 sm:mt-6 text-[8px] sm:text-[9px] text-slate-300 font-bold uppercase tracking-widest">
              Informational purposes only. Consult a legal professional for final advisory.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
