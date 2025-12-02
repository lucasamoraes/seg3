import React from 'react';
import SectionHeader from './SectionHeader';

const PARTNERS = [
  { name: 'Porto Seguro', logo: 'https://logo.clearbit.com/portoseguro.com.br' },
  { name: 'Allianz', logo: 'https://logo.clearbit.com/allianz.com.br' },
  { name: 'Bradesco Seguros', logo: 'https://logo.clearbit.com/bradescoseguros.com.br' },
  { name: 'Mapfre', logo: 'https://logo.clearbit.com/mapfre.com.br' },
  { name: 'Tokio Marine', logo: 'https://logo.clearbit.com/tokiomarine.com.br' },
  { name: 'Alfa Seguros', logo: 'https://logo.clearbit.com/alfaseguradora.com.br' },
  { name: 'American Life', logo: 'https://logo.clearbit.com/americanlife.com.br' },
  { name: 'Thinkseg', logo: 'https://logo.clearbit.com/thinkseg.com' },
];

const PartnersSection: React.FC = () => {
  return (
    <section className="py-20 bg-seg-dark relative overflow-hidden border-t border-white/10">
       <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
       
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader 
          title="Nossos Parceiros" 
          subtitle="Trabalhamos com as melhores seguradoras do mercado para garantir a sua tranquilidade."
          light={true}
        />
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 mt-12">
          {PARTNERS.map((partner) => (
            <div 
              key={partner.name}
              className="bg-white/95 backdrop-blur-sm rounded-xl p-6 flex items-center justify-center h-28 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 group border border-transparent hover:border-seg-light/50"
            >
              <img 
                src={partner.logo} 
                alt={`${partner.name} logo`} 
                className="max-h-14 max-w-full object-contain filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  const parent = (e.target as HTMLImageElement).parentElement;
                  if (parent) {
                    parent.innerText = partner.name;
                    parent.classList.add('text-seg-dark', 'font-bold', 'text-center', 'text-sm');
                  }
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;