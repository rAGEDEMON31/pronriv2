
import React from 'react';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup } from 'firebase/auth';
import { motion } from 'motion/react';
import { ShieldCheck, Lock, Globe } from 'lucide-react';

const LoginPage: React.FC = () => {
  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Error signing in with Google", error);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-slate-100 shadow-2xl rounded-[40px] p-10 text-center"
        >
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-white font-bold text-3xl">P</div>
          </div>
          
          <h1 className="text-3xl font-black tracking-tighter mb-2 uppercase">ProNRI Access</h1>
          <p className="text-slate-500 font-medium mb-10">Secure compliance portal for the Global Indian Diaspora</p>
          
          <button 
            onClick={handleGoogleLogin}
            className="w-full bg-white border border-slate-200 py-4 px-6 rounded-2xl flex items-center justify-center gap-4 hover:bg-slate-50 transition-all shadow-sm mb-8 group"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-6 h-6" alt="Google" />
            <span className="font-bold text-slate-700">Continue with Google</span>
          </button>
          
          <div className="grid grid-cols-3 gap-4 py-8 border-t border-slate-50">
            <div className="flex flex-col items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Verified</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Lock className="w-5 h-5 text-brand-orange" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Secure</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Globe className="w-5 h-5 text-blue-500" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global</span>
            </div>
          </div>
          
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-relaxed">
            By continuing, you agree to ProNRI's <br />
            <span className="text-slate-900">Terms of Service</span> and <span className="text-slate-900">Privacy Policy</span>
          </p>
        </motion.div>
        
        <p className="text-center mt-8 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          A Shanhira Tech Venture • 2026 Legal Sync
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
