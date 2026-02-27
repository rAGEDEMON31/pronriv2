
import React from 'react';
import { 
  Home, 
  Wallet, 
  Building2, 
  TrendingUp, 
  ArrowRight 
} from 'lucide-react';

interface FAQGridProps {
  onSelect: (question: string) => void;
}

const STARTER_CARDS = [
  {
    id: 'repatriate',
    title: 'Repatriate property sale',
    desc: 'How do I process proceeds from a property sale in India?',
    icon: Home,
    question: 'How do I repatriate sales proceeds of a property in India under FEMA?'
  },
  {
    id: 'nro-limits',
    title: 'NRO account limits',
    desc: 'What are the latest caps for NRO to NRE transfers?',
    icon: Wallet,
    question: 'What are the current RBI limits for transferring funds from NRO to NRE accounts?'
  },
  {
    id: 'inherited',
    title: 'Inherited property',
    desc: 'Compliance requirements for selling inherited property?',
    icon: Building2,
    question: 'What are the compliance steps for an NRI selling inherited property in India?'
  },
  {
    id: 'fema-stocks',
    title: 'FEMA rules for stocks',
    desc: 'Investment regulations for NRIs in Indian equity markets.',
    icon: TrendingUp,
    question: 'What are the FEMA regulations for NRIs investing in the Indian stock market?'
  }
];

const FAQGrid: React.FC<FAQGridProps> = ({ onSelect }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-4xl mx-auto">
      {STARTER_CARDS.map((card) => (
        <button
          key={card.id}
          onClick={() => onSelect(card.question)}
          className="p-4 sm:p-6 text-left bg-white border border-slate-100 rounded-2xl hover:border-brand-orange hover:shadow-xl transition-all group flex gap-3 sm:gap-4 items-start"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-brand-orange group-hover:bg-orange-50 transition-colors shrink-0">
            <card.icon className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-slate-900 mb-1 flex items-center justify-between text-sm sm:text-base">
              <span className="truncate">{card.title}</span>
              <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 hidden sm:block" />
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 leading-snug">{card.desc}</p>
          </div>
        </button>
      ))}
    </div>
  );
};

export default FAQGrid;
