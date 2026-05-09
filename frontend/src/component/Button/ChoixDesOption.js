import React from 'react';

function ChoixDesOption({ produitIndex, hoveredIndex }) {
  return (
    <div
      className={`border border-black absolute bottom-5 left-[25%] w-[50%] h-10 bg-white font-JosefinSans lg:text-sm text-center p-3 text-black transition-opacity duration-500 hover:bg-black hover:text-white 
      ${hoveredIndex === produitIndex ? 'opacity-100' : 'opacity-0'}`}
    >
      Choix Des Option
    </div>
  );
}

export default ChoixDesOption;
