import React from 'react'
import { BsChevronCompactLeft, BsChevronCompactRight } from 'react-icons/bs';
import {  useState,useEffect } from 'react';
import { getPrevSlideIndex, getNextSlideIndex } from '../../utils/SliderGtter';

function AnimatedSlider({slides}) {

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
      setCurrentIndex(getPrevSlideIndex(currentIndex, slides.length));
  };

  const nextSlide = () => {
      setCurrentIndex(getNextSlideIndex(currentIndex, slides.length));
  };

  const goToSlide = (slideIndex) => {
      setCurrentIndex(slideIndex);
  };
  useEffect(() => {
    const interval = setInterval(() => {
    nextSlide();
    }, 2000);

    return () => clearInterval(interval);
}, [currentIndex]);

  return (
    <div className='w-full max-w-[2000px] h-[300px]  md:h-[700px]  m-auto py-0 px-10 relative group'>
      <div
        style={{ backgroundImage: `url(${slides[currentIndex].url})` }}
        className='w-full h-full  bg-center bg-cover duration-500'
      ></div>
      <div className='hidden group-hover:block absolute top-[50%] -translate-x-0 translate-y-[-50%] left-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer'>
        <BsChevronCompactLeft onClick={prevSlide} size={30} />
      </div>
      <div className='hidden group-hover:block absolute top-[50%] -translate-x-0 translate-y-[-50%] right-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer'>
        <BsChevronCompactRight onClick={nextSlide} size={30} />
      </div>
      <div className='flex top-4 justify-center py-2'>
        {slides.map((slide,slideIndex) => (
          <div
            key={slideIndex}
            onClick={() => goToSlide(slideIndex)}
            className='text-2xl cursor-pointer'
          >
              {slide.img} 
          </div>
        ))}
      </div>
    </div>
  )
}

export default AnimatedSlider