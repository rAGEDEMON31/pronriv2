
import React from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isAssistant = message.role === 'assistant';

  // Helper to extract category if model starts with [Category]
  const extractCategory = (content: string) => {
    const match = content.match(/^\[(.*?)\]/);
    return match ? match[1] : null;
  };

  const category = isAssistant ? extractCategory(message.content) : null;
  const rawContent = category ? message.content.replace(/^\[.*?\]\s*/, '') : message.content;

  /**
   * Professional Markdown renderer
   * Handles: **bold**, - lists, ### headings, and line breaks
   */
  const renderFormattedText = (text: string) => {
    const lines = text.split('\n');
    const elements: React.ReactNode[] = [];
    let listBuffer: React.ReactNode[] = [];

    const flushList = () => {
      if (listBuffer.length > 0) {
        elements.push(
          <ul key={`list-${elements.length}`} className="list-disc ml-5 mb-4 space-y-2 text-slate-700">
            {listBuffer}
          </ul>
        );
        listBuffer = [];
      }
    };

    lines.forEach((line, index) => {
      const trimmedLine = line.trim();
      
      // 1. Handle Headings (e.g., #, ##, ###)
      if (trimmedLine.startsWith('#')) {
        flushList();
        const levelMatch = trimmedLine.match(/^(#+)\s*(.*)/);
        if (levelMatch) {
          const content = levelMatch[2];
          elements.push(
            <div key={`h-${index}`} className="mt-4 mb-2 first:mt-0">
              <span className="text-sm font-black uppercase tracking-wider text-brand-orange block">
                {parseBold(content)}
              </span>
            </div>
          );
          return;
        }
      }

      // 2. Handle Bullet Lists (starting with - or *)
      if (trimmedLine.startsWith('- ') || trimmedLine.startsWith('* ')) {
        const content = trimmedLine.substring(2);
        listBuffer.push(
          <li key={`li-${index}`} className="pl-1">
            {parseBold(content)}
          </li>
        );
      } 
      // 3. Handle Empty Lines
      else if (trimmedLine === '') {
        flushList();
        elements.push(<div key={`br-${index}`} className="h-2" />);
      } 
      // 4. Handle Paragraphs
      else {
        flushList();
        elements.push(
          <p key={`p-${index}`} className="mb-3 last:mb-0">
            {parseBold(trimmedLine)}
          </p>
        );
      }
    });
    
    flushList();
    return elements;
  };

  // Helper to parse **bold text** and clean up symbols
  const parseBold = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-bold text-slate-900">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div className={`flex flex-col mb-8 ${isAssistant ? 'items-start' : 'items-end'}`}>
      {isAssistant && (
        <div className="flex items-center gap-2 mb-2 px-1">
          <div className="w-6 h-6 bg-slate-900 rounded flex items-center justify-center text-white text-[10px] font-bold">P</div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ProNRI Response</span>
          {category && (
            <span className="bg-orange-50 text-brand-orange text-[10px] font-bold px-2 py-0.5 rounded-full border border-orange-100">
              {category}
            </span>
          )}
        </div>
      )}
      
      <div
        className={`max-w-[92%] md:max-w-[85%] p-4 sm:p-6 rounded-2xl shadow-sm transition-all border ${
          isAssistant
            ? 'bg-white text-slate-700 border-slate-100 rounded-tl-none ring-1 ring-slate-900/5'
            : 'bg-brand-orange text-white border-brand-orange rounded-tr-none shadow-lg shadow-orange-200'
        }`}
      >
        <div className="text-sm sm:text-[15px] leading-relaxed">
          {renderFormattedText(rawContent)}
        </div>
        
        {message.groundingLinks && message.groundingLinks.length > 0 && (
          <div className={`mt-5 pt-4 border-t flex flex-wrap gap-2 ${isAssistant ? 'border-slate-100' : 'border-orange-400'}`}>
            <span className={`text-[9px] uppercase font-black block w-full mb-1 tracking-tighter ${isAssistant ? 'text-slate-400' : 'text-orange-100'}`}>
              Regulatory Sources & References:
            </span>
            {message.groundingLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.uri}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-[11px] px-3 py-1.5 rounded-lg border transition-all flex items-center gap-1.5 font-semibold ${
                  isAssistant 
                    ? 'bg-slate-50 border-slate-200 hover:bg-white hover:border-brand-orange hover:text-brand-orange text-slate-600'
                    : 'bg-orange-700/50 border-orange-400 hover:bg-orange-700 text-white'
                }`}
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                {link.title}
              </a>
            ))}
          </div>
        )}
      </div>
      <span className="text-[10px] text-gray-400 mt-2 px-1 font-medium italic">{message.timestamp}</span>
    </div>
  );
};

export default MessageBubble;
