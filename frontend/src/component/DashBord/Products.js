import React, { useState,useEffect } from 'react';
import ProductForm from './ProductsCompent/ProductForm';
import Searchbar from './ProductsCompent/Searchbar';
import ProductResults from './ProductsCompent/ProductResults';
import axios from '../../services/api/axios';
import useAxiosPrivate from '../../_hooks/useAxiosPrivate';
const Products = () => {
  const [products, setProducts] = useState([]);
  const axiosPrivate = useAxiosPrivate();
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

  const [searchResults, setSearchResults] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  const handleSearch = async (query) => {
    const product = products.find(product => product.name === query);
    
    if (!product) {
      setSearchResults([])
      return;
    }
    try {
      const response = await axios.get(`/products/${product._id}`, {
        headers: { 'Content-Type': 'application/json' }
      });
      console.log(response.data)
      setSearchResults([response.data]);
    } catch (error) {
      console.error('Error fetching search results:', error);
    }
  };
  
  
  

  const handleDelete = async (productId) => {
    try {
      const response = await axiosPrivate.delete(`/products`, {
        headers: { 'Content-Type': 'application/json' },
        data: { id: productId }
      });
  
      console.log(response.data);
      
      setProducts(prevProducts => prevProducts.filter(product => product.id !== productId));
      setSearchResults([]);
  
    } catch (error) {
      console.error('Error deleting the product:', error);
    }
  };
  
  

  const handleUpdate = (productId) => {
    const productToUpdate = products.find(product => product._id === productId);
  
    if (productToUpdate && typeof productToUpdate.createdAt === 'string') {
      productToUpdate.createdAt = new Date(productToUpdate.createdAt);
    }
  
    setSelectedProduct(productToUpdate);
  };
  

  const handleUpdateFormSubmit = async (updatedProduct) => {
    try {
      const response = await axiosPrivate.put(`/products`, updatedProduct, {
        headers: { 'Content-Type': 'application/json' }
      });
  
      console.log(response.data);
      setSearchResults([]);
      setProducts(prevProducts => prevProducts.map(product =>product.id === updatedProduct.id ? updatedProduct : product));
  
    } catch (error) {
      console.error('Error updating the product:', error);
    }
  };
  

  return (
    <div className='lg:flex justify-between'>
      <ProductForm product={selectedProduct} onUpdateSubmit={handleUpdateFormSubmit} />
      <div className='mt-5'>
        <Searchbar onSearch={handleSearch} />
        <ProductResults 
          products={searchResults} 
          onDelete={handleDelete} 
          onUpdate={handleUpdate} 
        />
      </div>
    </div>
  );
};

export default Products;
