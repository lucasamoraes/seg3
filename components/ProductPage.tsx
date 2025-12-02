import React, { useEffect } from 'react';
import { ArrowLeft, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import { InsuranceProduct } from '../types';

interface ProductPageProps {
  product: InsuranceProduct;
  onBack: () => void;
}

const ProductPage: React.FC<ProductPageProps> = ({ product, onBack }) => {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [product]);

  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      
      {/* Header / Breadcrumb */}
      <div className="bg-seg-dark text-white pb-20 pt-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-seg-light opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center text-gray-300 hover:text-white transition-colors mb-6 text-sm font-medium"
          >
            <ArrowLeft size={16} className="mr-2" />
            Voltar para Home
          </button>
          
          <div className="flex items-center mb-4">
             <div className="p-3 bg-white/10 rounded-xl mr-4 backdrop-blur-sm">
                <product.icon size={32} className="text-seg-light" />
             </div>
             <span className="inline-block px-3 py-1 rounded-full bg-seg-light/20 text-seg-light text-xs font-bold uppercase tracking-wider">
               {product.category === 'individual' ? 'Para Você' : 'Para Sua Empresa'}
             </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{product.title}</h1>
          <p className="text-xl text-gray-200 max-w-2xl">{product.description}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Por que contratar o {product.title}?</h2>
              
              <div className="prose text-gray-600 mb-8">
                <p className="mb-4">
                  O <strong>{product.title}</strong> da SEG3 oferece a proteção ideal para suas necessidades. 
                  Trabalhamos com as melhores seguradoras do mercado para garantir que você tenha 
                  assistência completa quando mais precisar.
                </p>
                <p>
                  Não deixe imprevistos atrapalharem seus planos. Com nossa consultoria especializada, 
                  você encontra o plano perfeito que cabe no seu bolso e atende todas as suas expectativas.
                </p>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-4">Principais Benefícios</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start">
                  <CheckCircle2 className="text-seg-light mt-1 mr-3 flex-shrink-0" size={20} />
                  <span>Cobertura abrangente e personalizada</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="text-seg-light mt-1 mr-3 flex-shrink-0" size={20} />
                  <span>Atendimento ágil em caso de sinistro</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="text-seg-light mt-1 mr-3 flex-shrink-0" size={20} />
                  <span>Assistência 24 horas</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="text-seg-light mt-1 mr-3 flex-shrink-0" size={20} />
                  <span>Melhor custo-benefício do mercado</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100 flex items-center">
              <ShieldCheck className="text-seg-main w-12 h-12 mr-4 hidden sm:block" />
              <div>
                <h3 className="text-lg font-bold text-seg-dark mb-1">Especialistas em Seguros</h3>
                <p className="text-gray-600 text-sm">Nossa equipe analisa seu perfil para encontrar a apólice perfeita.</p>
              </div>
            </div>
          </div>

          {/* Sidebar / CTA */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-28 border-t-4 border-seg-light">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Solicite uma Cotação</h3>
              <p className="text-gray-500 text-sm mb-6">
                Receba uma proposta personalizada para {product.title} em poucos minutos.
              </p>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-seg-light focus:border-transparent outline-none transition-all" placeholder="Seu nome" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp / Telefone</label>
                  <input type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-seg-light focus:border-transparent outline-none transition-all" placeholder="(00) 00000-0000" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mensagem (Opcional)</label>
                  <textarea className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-seg-light focus:border-transparent outline-none transition-all h-24" placeholder={`Olá, gostaria de saber mais sobre ${product.title}...`}></textarea>
                </div>
                
                <a 
                  href={`https://wa.me/message/4REBVWPA2UHHN1?text=Olá, gostaria de uma cotação para ${product.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-colors shadow-md hover:shadow-lg"
                >
                  <MessageCircle size={18} className="mr-2" />
                  Cotar via WhatsApp
                </a>
                
                <p className="text-xs text-center text-gray-400 mt-4">
                  Ao enviar, você concorda com nossa política de privacidade.
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductPage;