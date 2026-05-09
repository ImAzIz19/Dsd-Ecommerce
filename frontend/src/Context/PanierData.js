import React, { createContext, useState, useEffect } from 'react';


const PanierContext =createContext({})

export const PanierProvider = ({ children })=>{
    const [purchasedItemsList, setPurchasedItemsList] = useState([]);
    const [cartOpen, setCartOpen] = useState(false);

    useEffect(() => {
      document.body.classList.toggle('overflow-hidden', cartOpen);
  
      return () => {
        document.body.classList.remove('overflow-hidden');
      };
    }, [cartOpen]);
  
    const handleCartClicking = () => {
      setCartOpen(!cartOpen);
    };
  
    const handleItemIncr = (index) => {
      const updatedList = [...purchasedItemsList];
      updatedList[index].Num++;
      setPurchasedItemsList(updatedList);
    };
  
    const handleItemDecr = (index) => {
      const updatedList = [...purchasedItemsList];
      if (updatedList[index].Num > 1) {
        updatedList[index].Num--;
        setPurchasedItemsList(updatedList);
      }
    };
  
    const calculateSubtotal = () => {
      return purchasedItemsList.reduce((total, item) => total + (item.Prix * item.Num), 0);
    };
  
    const deleteItemPurshed = (index) => {
      const updatedList = purchasedItemsList.filter((item, i) => i !== index);
      setPurchasedItemsList(updatedList);
    };
    return (
        <PanierContext.Provider value={{
            purchasedItemsList, 
            setPurchasedItemsList,
            cartOpen,
            setCartOpen,
            handleCartClicking,
            handleItemIncr,
            handleItemDecr,
            calculateSubtotal,
            deleteItemPurshed
        }} >
            {children}
        </PanierContext.Provider>
    )
}

export default PanierContext