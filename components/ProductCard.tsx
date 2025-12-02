import React from 'react';
import { ArrowRight } from 'lucide-react';
import { InsuranceProduct } from '../types';

interface ProductCardProps {
  product: InsuranceProduct;
  onClick?: (product: InsuranceProduct) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div 
      onClick={() => onClick && onClick(product)}
      className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-seg-light/30 flex flex-col h-full overflow-hidden cursor-pointer"
    >
      
      {/* Hover decoration */}
      <div className="absolute top-0 left-0 w-1 h-full bg-seg-light transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
      
      <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-blue-50 text-seg-main group-hover:bg-seg-main group-hover:text-white transition-colors duration-300">
        <product.icon size={28} />
      </div>
      
      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-seg-main transition-colors">
        {product.title}
      </h3>
      
      <p className="text-gray-500 text-sm mb-6 leading-relaxed flex-grow">
        {product.description}
      </p>
      
      <div className="flex items-center text-seg-light font-semibold text-sm group-hover:translate-x-1 transition-transform">
        Saiba mais <ArrowRight size={16} className="ml-2" />
      </div>
    </div>
  );
};

export default ProductCard;