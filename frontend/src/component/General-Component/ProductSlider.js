import React, { useState } from 'react';
import { BsCart3 } from "react-icons/bs";
import ChoixDesOption from '../Button/ChoixDesOption';
import { MdNavigateNext, MdNavigateBefore } from "react-icons/md";
import { Link } from 'react-router-dom';

const SLIDE_COUNT = 9; 

function ProductSlider({ products, productNumberarray, nextSlide, prevSlide, currentIndex, setCurrentIndex }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const handleMouseEnter = (index) => {
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  const startIndex = currentIndex * SLIDE_COUNT;
  const endIndex = startIndex + SLIDE_COUNT;

  const currentProducts = products.slice(startIndex, endIndex);

  const changeIndex = (index) => {
    setCurrentIndex(index - 1);
  };

  return (
    <div className='max-w-[2000px] lg:px-16 relative flex flex-wrap'>
      {currentProducts.map((product, index) => (
        <div key={product._id} className='w-[50%] px-5 pb-5 md:w-[33%]'>
          <Link to={`/produits/${product.name}`}>
            <div className='relative'>
              <img 
                src={product.image} 
                alt={product.name}
                onMouseEnter={() => handleMouseEnter(index + startIndex)} 
                onMouseLeave={handleMouseLeave} 
              />
              <ChoixDesOption produitIndex={index + startIndex} hoveredIndex={hoveredIndex} />
            </div>
            <div className='flex justify-center p-2 border lg:hidden'>
              <BsCart3 />
            </div>
          </Link>
          <div className='md:flex justify-between'>
            <Link to={`/produits/${product.name}`}>
              <p className='cursor-pointer'>{product.name}</p>
            </Link>
            <p className='p-0 md:p-4 font-bold text-base text-black'>{product.price} Dt</p>
          </div>
        </div>
      ))}
      <div className='w-full flex justify-center align-middle'>
        <MdNavigateBefore className='w-6 h-6 cursor-pointer' onClick={prevSlide} />
        {productNumberarray.map((i, index) => (
          <p className='p-0 px-2 cursor-pointer' key={index} onClick={() => changeIndex(i)}>{i}</p>
        ))}
        <MdNavigateNext className='w-6 h-6 cursor-pointer' onClick={nextSlide} />
      </div>
    </div>
  );
}

export default ProductSlider;
