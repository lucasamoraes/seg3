import React from 'react';
import { Shield, MessageCircle } from 'lucide-react';

const FloatingWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 group flex items-center justify-end">
      
      {/* Tooltip text */}
      <div className="mr-4 px-4 py-2 bg-white text-gray-800 rounded-lg shadow-lg font-medium text-sm opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap hidden md:block">
        Quero um seguro
        <div className="absolute right-0 top-1/2 transform translate-x-1 -translate-y-1/2 w-2 h-2 bg-white rotate-45"></div>
      </div>

      <a
        href="https://wa.me/message/4REBVWPA2UHHN1"
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-16 h-16 flex items-center justify-center transition-transform duration-300 transform group-hover:scale-110 drop-shadow-2xl"
        aria-label="Fale conosco no WhatsApp"
      >
        {/* Shield Background using Lucide Icon filled */}
        <Shield 
          className="w-full h-full text-green-500 fill-green-500 absolute inset-0" 
          strokeWidth={1.5}
          stroke="white"
        />
        
        {/* WhatsApp Icon Inside */}
        <div className="relative z-10 text-white pb-1">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="32" 
            height="32" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        </div>
        
        {/* Pulse Effect Ring */}
        <div className="absolute inset-0 bg-green-500 rounded-full opacity-20 animate-ping -z-10 scale-75"></div>
      </a>
    </div>
  );
};

export default FloatingWhatsApp;