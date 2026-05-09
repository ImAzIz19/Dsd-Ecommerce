import React, { useState, useEffect } from 'react';
import { BsChevronCompactLeft, BsChevronCompactRight } from 'react-icons/bs';
import ReactImageMagnify from 'react-image-magnify';
import { getPrevSlideIndex, getNextSlideIndex } from '../../utils/SliderGtter';

function AnimatedSlider({ slides }) {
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
    <div className="w-full max-w-[2000px] h-[300px] md:h-[700px] m-auto py-0 px-10 relative group">

      <ReactImageMagnify
        {...{
          smallImage: {
            alt: 'Slide Image',
            isFluidWidth: true,
            src: slides[currentIndex].url,
          },
          largeImage: {
            src: slides[currentIndex].url,
            width: 1200,
            height: 1800,
          },
        }}
      />
      <div className="hidden group-hover:block absolute top-[50%] -translate-x-0 translate-y-[-50%] left-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer">
        <BsChevronCompactLeft onClick={prevSlide} size={30} />
      </div>
      <div className="hidden group-hover:block absolute top-[50%] -translate-x-0 translate-y-[-50%] right-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer">
        <BsChevronCompactRight onClick={nextSlide} size={30} />
      </div>
      <div className="flex top-4 justify-center py-2">
        {slides.map((slide, slideIndex) => (
          <div
            key={slideIndex}
            onClick={() => goToSlide(slideIndex)}
            className="text-2xl cursor-pointer"
          >
            {slideIndex === currentIndex ? (
              <div className="text-white">
                {slide.img} 
              </div>
            ) : (
              <div className="text-gray-400">
                {slide.img}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default AnimatedSlider;
