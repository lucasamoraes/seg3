import React from 'react';
import { MessageCircle } from 'lucide-react';

const CtaSection: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-seg-dark rounded-3xl p-8 md:p-16 text-center shadow-2xl relative overflow-hidden">
          {/* Background circles */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-seg-light opacity-20 rounded-full"></div>
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-seg-lime opacity-10 rounded-full"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ainda com dúvidas sobre qual seguro escolher?
            </h2>
            <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
              Nossos especialistas estão prontos para analisar seu perfil e indicar a melhor solução com o melhor custo-benefício do mercado.
            </p>
            
            <div className="flex justify-center">
              <a 
                href="https://wa.me/message/4REBVWPA2UHHN1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-10 py-4 bg-green-500 hover:bg-green-600 text-white rounded-full font-bold text-lg transition-all shadow-lg flex items-center justify-center transform hover:scale-105"
              >
                <MessageCircle className="mr-2 w-6 h-6" />
                Chamar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;