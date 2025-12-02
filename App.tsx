import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import SectionHeader from './components/SectionHeader';
import Footer from './components/Footer';
import CtaSection from './components/CtaSection';
import ProductPage from './components/ProductPage';
import PartnersSection from './components/PartnersSection';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { INDIVIDUAL_PRODUCTS, BUSINESS_PRODUCTS } from './constants';
import { InsuranceProduct } from './types';

function App() {
  const [selectedProduct, setSelectedProduct] = useState<InsuranceProduct | null>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleProductSelect = (product: InsuranceProduct) => {
    setSelectedProduct(product);
    window.scrollTo(0, 0);
  };

  const handleGoHome = () => {
    setSelectedProduct(null);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar 
        onNavigate={scrollToSection} 
        onSelectProduct={handleProductSelect}
        onGoHome={handleGoHome}
      />
      
      <main>
        {selectedProduct ? (
          <ProductPage 
            product={selectedProduct} 
            onBack={handleGoHome} 
          />
        ) : (
          <>
            <Hero />
            
            {/* Para Você Section */}
            <section id="voce" className="py-24 bg-white relative">
               <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                 <SectionHeader 
                   title="Proteção Para Você" 
                   subtitle="Seguros pensados para seu estilo de vida, garantindo a proteção que você e sua família merecem."
                 />
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                   {INDIVIDUAL_PRODUCTS.map((product) => (
                     <ProductCard 
                       key={product.id} 
                       product={product} 
                       onClick={handleProductSelect}
                     />
                   ))}
                 </div>
               </div>
            </section>

            {/* Feature/Trust Banner (Tokio style visual break) */}
            <section id="sobre" className="py-20 bg-seg-dark text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/600?blur')] opacity-10 bg-cover bg-center"></div>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-white/20">
                  <div className="p-4">
                    <h3 className="text-4xl font-bold text-seg-light mb-2">10+</h3>
                    <p className="text-lg">Anos de Experiência</p>
                  </div>
                  <div className="p-4">
                    <h3 className="text-4xl font-bold text-seg-light mb-2">24h</h3>
                    <p className="text-lg">Assistência Humanizada</p>
                  </div>
                  <div className="p-4">
                    <h3 className="text-4xl font-bold text-seg-light mb-2">100%</h3>
                    <p className="text-lg">Digital e Sem Burocracia</p>
                  </div>
                </div>
              </div>
            </section>
            
      

            {/* Para Empresa Section */}
            <section id="empresa" className="py-24 bg-gray-50">
               <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                 <SectionHeader 
                   title="Para Sua Empresa" 
                   subtitle="Soluções corporativas personalizadas para garantir a continuidade e o sucesso do seu negócio."
                 />
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                   {BUSINESS_PRODUCTS.map((product) => (
                     <ProductCard 
                       key={product.id} 
                       product={product} 
                       onClick={handleProductSelect}
                     />
                   ))}
                 </div>
               </div>
            </section>

                  {/* Partners Section - Added Here */}
            <PartnersSection />

            <CtaSection />
          </>
        )}
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;