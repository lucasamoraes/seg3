
import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { INDIVIDUAL_PRODUCTS, BUSINESS_PRODUCTS } from '../constants';
import { InsuranceProduct } from '../types';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onSelectProduct: (product: InsuranceProduct) => void;
  onGoHome: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, onSelectProduct, onGoHome }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    onGoHome();
    // Small timeout to allow view to switch back to home before scrolling
    setTimeout(() => {
      onNavigate(sectionId);
    }, 100);
    setIsOpen(false);
  };

  const handleProductClick = (product: InsuranceProduct) => {
    onSelectProduct(product);
    setIsOpen(false);
  };

  const toggleMobileSubmenu = (menu: string) => {
    if (mobileSubmenu === menu) {
      setMobileSubmenu(null);
    } else {
      setMobileSubmenu(menu);
    }
  }

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-2' : 'bg-seg-dark/90 backdrop-blur-md py-2'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={onGoHome}>
             <Logo className={scrolled ? '' : 'text-white'} />
             {!scrolled && <span className="ml-3 text-white font-medium hidden lg:block border-l pl-3 border-white/30 text-sm">Corretora de Seguros</span>}
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            
            {/* Dropdown Para Você */}
            <div className="relative group">
              <button 
                className={`flex items-center font-medium hover:text-seg-light transition-colors py-4 ${scrolled ? 'text-gray-700' : 'text-white'}`}
                onClick={() => handleNavClick('voce')}
              >
                Para Você
                <ChevronDown size={16} className="ml-1 group-hover:rotate-180 transition-transform duration-200" />
              </button>
              
              {/* Dropdown Menu */}
              <div className="absolute left-0 mt-0 w-64 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 overflow-hidden">
                <div className="py-2">
                  {INDIVIDUAL_PRODUCTS.map((prod) => (
                    <button
                      key={prod.id}
                      onClick={() => handleProductClick(prod)}
                      className="block w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-seg-main transition-colors flex items-center"
                    >
                      <prod.icon size={16} className="mr-3 text-seg-light" />
                      {prod.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Dropdown Para Empresa */}
            <div className="relative group">
              <button 
                className={`flex items-center font-medium hover:text-seg-light transition-colors py-4 ${scrolled ? 'text-gray-700' : 'text-white'}`}
                onClick={() => handleNavClick('empresa')}
              >
                Para Sua Empresa
                <ChevronDown size={16} className="ml-1 group-hover:rotate-180 transition-transform duration-200" />
              </button>

              {/* Dropdown Menu */}
              <div className="absolute left-0 mt-0 w-64 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 overflow-hidden">
                <div className="py-2">
                  {BUSINESS_PRODUCTS.map((prod) => (
                    <button
                      key={prod.id}
                      onClick={() => handleProductClick(prod)}
                      className="block w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-seg-main transition-colors flex items-center"
                    >
                      <prod.icon size={16} className="mr-3 text-seg-light" />
                      {prod.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button 
              onClick={() => handleNavClick('sobre')}
              className={`font-medium hover:text-seg-light transition-colors ${scrolled ? 'text-gray-700' : 'text-white'}`}
            >
              Sobre a SEG3
            </button>
            
            <a 
              href="https://wa.me/message/4REBVWPA2UHHN1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-4 py-2 rounded-full bg-seg-light text-white font-semibold hover:bg-cyan-600 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 text-sm"
            >
              <MessageCircle size={16} className="mr-2" />
              Cotação
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${scrolled ? 'text-gray-700' : 'text-white'}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white absolute w-full shadow-xl border-t max-h-[90vh] overflow-y-auto">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            
            {/* Mobile Para Você */}
            <div>
              <button 
                onClick={() => toggleMobileSubmenu('voce')}
                className="flex w-full justify-between items-center px-3 py-4 text-base font-medium text-gray-700 hover:text-seg-main hover:bg-gray-50 rounded-md"
              >
                Para Você
                <ChevronDown size={16} className={`transform transition-transform ${mobileSubmenu === 'voce' ? 'rotate-180' : ''}`} />
              </button>
              {mobileSubmenu === 'voce' && (
                <div className="pl-6 bg-gray-50 rounded-md mb-2">
                  {INDIVIDUAL_PRODUCTS.map((prod) => (
                    <button
                      key={prod.id}
                      onClick={() => handleProductClick(prod)}
                      className="block w-full text-left px-3 py-3 text-sm text-gray-600 hover:text-seg-main border-l-2 border-transparent hover:border-seg-light"
                    >
                      {prod.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Para Empresa */}
            <div>
              <button 
                onClick={() => toggleMobileSubmenu('empresa')}
                className="flex w-full justify-between items-center px-3 py-4 text-base font-medium text-gray-700 hover:text-seg-main hover:bg-gray-50 rounded-md"
              >
                Para Sua Empresa
                <ChevronDown size={16} className={`transform transition-transform ${mobileSubmenu === 'empresa' ? 'rotate-180' : ''}`} />
              </button>
              {mobileSubmenu === 'empresa' && (
                <div className="pl-6 bg-gray-50 rounded-md mb-2">
                  {BUSINESS_PRODUCTS.map((prod) => (
                    <button
                      key={prod.id}
                      onClick={() => handleProductClick(prod)}
                      className="block w-full text-left px-3 py-3 text-sm text-gray-600 hover:text-seg-main border-l-2 border-transparent hover:border-seg-light"
                    >
                      {prod.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button onClick={() => handleNavClick('sobre')} className="block w-full text-left px-3 py-4 text-base font-medium text-gray-700 hover:text-seg-main hover:bg-gray-50 rounded-md">
              Sobre Nós
            </button>
            <a 
              href="https://wa.me/message/4REBVWPA2UHHN1"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mt-4 flex items-center justify-center px-4 py-3 rounded-lg bg-seg-main text-white font-bold"
            >
              <MessageCircle size={18} className="mr-2" />
              Ligar Agora
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
