import React, { createContext, useState, useContext } from 'react';
import { validateForm } from '../_form-validation/formValidation';
import PanierContext from './PanierData';
import axios from '../services/api/axios';
import { useNavigate, useLocation } from 'react-router-dom';

const CommanderContext = createContext({});

export const CommanderProvider = ({ children }) => {
  const { purchasedItemsList,setPurchasedItemsList,calculateSubtotal } = useContext(PanierContext);
  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    rue: '',
    ville: '',
    codePostal: '',
    telephone: '',
    email: '',
    Order: purchasedItemsList,
    orderSum:2000

  });
  console.log(purchasedItemsList)
  const [errors, setErrors] = useState({});
  const navigate = useNavigate(); 
  const location = useLocation(); 

  const validate = () => {
    const tempErrors = validateForm(formData);
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleClear = () => {
    setPurchasedItemsList([])
    setFormData({
      prenom: '',
      nom: '',
      rue: '',
      ville: '',
      codePostal: '',
      telephone: '',
      email: '',
      Order: purchasedItemsList
    });
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validate()) {
      console.log('Form data:', formData);
      
      try {
        const response = await axios.post('/orders', JSON.stringify(formData), {
          headers: { 
            'Content-Type': 'application/json',
          },
        });

        console.log('Order added successfully:', response.data);
        handleClear(); 
        navigate('/', { state: { from: location }, replace: true });
      } catch (error) {
        console.error('Error adding order:', error);
        alert('An error occurred while adding the order. Please try again.');
      }
    } else {
      console.log('Form validation failed');
      alert('Please correct the errors in the form.');
    }
  };

  return (
    <CommanderContext.Provider value={{ formData, errors, handleChange, handleSubmit }}>
      {children}
    </CommanderContext.Provider>
  );
};

export default CommanderContext;
