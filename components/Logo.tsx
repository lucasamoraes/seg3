import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex items-center font-bold tracking-tighter text-2xl ${className} select-none`}>
      <span className="text-seg-light text-3xl">S</span>
      <span className="text-seg-main text-3xl">E</span>
      <span className="text-seg-lime text-3xl">G</span>
      <span className="text-seg-lime text-3xl ml-0.5">3</span>
    </div>
  );
};

export default Logo;