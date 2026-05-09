export const getPrevSlideIndex = (currentIndex, length) => {
    return currentIndex === 0 ? length - 1 : currentIndex - 1;
};
  
  export const getNextSlideIndex = (currentIndex, length) => {
    return currentIndex === length - 1 ? 0 : currentIndex + 1;
};