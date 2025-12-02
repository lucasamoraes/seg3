import React from 'react';
import { Facebook, Instagram, Linkedin, MapPin, Mail, Phone } from 'lucide-react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div>
            <Logo className="mb-6" />
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              A SEG3 é uma corretora moderna focada em simplificar o acesso a seguros de qualidade. Proteção e transparência para você e sua empresa.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-seg-light transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-seg-light transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-seg-light transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-seg-light">Para Você</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Seguro Auto</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Seguro Residencial</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Seguro de Vida</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Seguro Viagem</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-seg-light">Para Empresa</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Saúde Empresarial</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Responsabilidade Civil</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Seguro de Frota</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Vida em Grupo</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-seg-light">Contato</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 mt-0.5 text-seg-light" />
                <span>Av. Rio Branco, 1871 – Sala 1013<br />Juiz de Fora - MG</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-3 text-seg-light" />
                <span>(32) 3000-0000</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-3 text-seg-light" />
                <span>contato@seg3.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} SEG3 Corretora de Seguros. Todos os direitos reservados.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <a href="#" className="hover:text-white">Política de Privacidade</a>
            <a href="#" className="hover:text-white">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;