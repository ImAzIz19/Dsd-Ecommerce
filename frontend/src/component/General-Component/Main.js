import React, { useState, useEffect, useContext } from 'react';
import Filter from './Filter';
import ProductSlider from './ProductSlider';
import axios from '../../services/api/axios';
import AccueilContext from '../../Context/AccueilData';
const min = 900;
const max = 9999;

function Main() {
  const {products,setProducts}=useContext(AccueilContext)
  const [values, setValues] = useState([min, max]);
  const [isOpen, setIsOpen] = useState(false);
  const [sortOption, setSortOption] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);



  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const getProducts = async () => {
      try {
        const response = await axios.get('/products', {
          signal: controller.signal
          
        });
        if (isMounted) {
          setProducts(response.data);
        }
      } catch (err) {
        console.error(err);
      }
    };

    getProducts();
    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);
  const filteredProducts = products
    .filter(product => product.price >= values[0] && product.price <= values[1])
    .sort((a, b) => {
      if (sortOption === "asc") {
        return a.price - b.price;
      } else if (sortOption === "desc") {
        return b.price - a.price;
      } else {
        return 0;
      }
    });


  const productNumber = Math.ceil(filteredProducts.length / 9); 

  const productNumberarray = Array.from({ length: productNumber }, (v, k) => k + 1);

  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? productNumberarray.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };
  
  const nextSlide = () => {
    const isLastSlide = currentIndex === productNumberarray.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };
  
  
  const handleSortChange = (event) => {
    setSortOption(event.target.value);
  };

  const clearFilter = () => {
    setValues([min, max]);
  };

  const togglePopover = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <Filter
        togglePopover={togglePopover}
        clearFilter={clearFilter}
        min={min}
        max={max}
        values={values}
        setValues={setValues}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        sortOption={sortOption}
        handleSortChange={handleSortChange}
      />
      <ProductSlider
        products={filteredProducts}
        productNumberarray={productNumberarray}
        prevSlide={prevSlide}
        nextSlide={nextSlide}
        currentIndex={currentIndex} 
        setCurrentIndex={setCurrentIndex}
      />
    </>
  );
}

export default Main;
