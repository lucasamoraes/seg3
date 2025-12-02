import React from 'react';
import { ArrowRight, Shield } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div id="home" className="relative bg-gradient-to-br from-seg-dark to-seg-main pt-16 pb-8 lg:pt-20 lg:pb-12 overflow-hidden">
      
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-seg-light opacity-10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-seg-lime opacity-10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-12 items-center">
          
          {/* Left Content - Pulled up to ensure visibility above fold */}
          <div className="text-center lg:text-left space-y-4 lg:space-y-3 mt-4 lg:-mt-20">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-seg-accent text-sm font-medium backdrop-blur-sm border border-white/20">
              <Shield size={14} className="mr-2" />
              Com a SEG3, seu seguro vai além! 🚀
            </div>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              O que fazer em caso de <span className="text-seg-light">sinistro?</span><br />
              Nós resolvemos para você.
            </h1>
            
            <p className="text-base md:text-lg text-gray-200 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Tranquilidade para sua vida pessoal e segurança estratégica para sua empresa. 
              A SEG3 une tecnologia e atendimento humano para cuidar do que importa.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-3">
              <a 
                href="https://wa.me/message/4REBVWPA2UHHN1"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 bg-seg-light text-white rounded-full font-bold text-lg hover:bg-cyan-600 transition-all shadow-lg hover:shadow-cyan-500/30 flex items-center justify-center cursor-pointer"
              >
                Cotar Agora
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <button onClick={() => document.getElementById('voce')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-3.5 bg-transparent border-2 border-white/30 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center">
                Nossos Serviços
              </button>
            </div>
          </div>

          {/* Right Image/Card - Shield Shape using SVG Mask */}
          <div className="relative hidden lg:block flex justify-center py-6">
            
            {/* 
              We use an SVG to render the image clipped by the exact path of the Lucide Shield icon.
              The viewBox is 0 0 24 24 to match the path data coordinates.
            */}
            <div className="w-full max-w-[420px] lg:max-w-[580px] aspect-[4/5] filter drop-shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
              <svg viewBox="0 0 24 24" className="w-full h-full">
                <defs>
                  <clipPath id="lucide-shield-clip">
                    {/* Exact path from Lucide Shield Icon */}
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </clipPath>
                </defs>
                
                {/* The Image clipped by the shield */}
                <image 
                  href="https://picsum.photos/800/1000?grayscale" 
                  x="0" 
                  y="0" 
                  width="24" 
                  height="24" 
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#lucide-shield-clip)"
                />
                
                {/* Overlay Gradient for Text Readability */}
                <foreignObject x="0" y="0" width="24" height="24" clipPath="url(#lucide-shield-clip)">
                  <div className="w-full h-full bg-gradient-to-t from-seg-dark/90 via-transparent to-transparent flex flex-col justify-end p-[10%] pb-[20%]">
          
                  </div>
                </foreignObject>

                {/* Stroke Outline */}
                <path 
                  d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" 
                  fill="none" 
                  stroke="rgba(255,255,255,0.3)" 
                  strokeWidth="0.2" 
                />
              </svg>
            </div>

            {/* Floating Badge */}
            <div className="absolute bottom-20 -left-4 lg:left-0 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 animate-bounce z-20" style={{ animationDuration: '3s' }}>
              <div className="bg-green-100 p-2 rounded-full">
                <Shield className="text-green-600 w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Proteção Ativa</p>
                <p className="text-sm font-bold text-gray-900">24 horas / 7 dias</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;