import React, { useContext } from 'react';
import { IoClose } from 'react-icons/io5';
import PanierContext from '../../Context/PanierData';

function ProductsList() {
  const {
    purchasedItemsList, 
    handleItemIncr, 
    handleItemDecr, 
    deleteItemPurshed
  } = useContext(PanierContext);

  return (
    <div className='w-full md:w-[70%] text-center md:flex     '>
    <h1 className='text-4xl font-bold py-8 md:px-24  '>Panier</h1>
      {purchasedItemsList.length > 0 ? (
        <div className='md:p-10 m-2 border'>
          {purchasedItemsList.map((item, index) => (
            <div key={item.id} className='flex justify-center md:justify-between text-wrap p-10'>
              <div className='relative'>
                <img src={item.img} alt='' className='w-16 h-12 lg:w-24 lg:h-20' />
                <IoClose className='absolute w-4 h-4 -top-2 -left-2 hover:rounded-xl hover:bg-black hover:text-white' onClick={() => deleteItemPurshed(index)} />
              </div>
              <div className='md:flex'>
                <div>
                <h1 className='pl-5 p-0 lg:text-xl'>{item.Name}</h1>
                <div className='pl-5 pt-0'>
                  <h1 className='flex items-center'>
                    <span className='cursor-pointer text-2xl' onClick={() => handleItemDecr(index)}>-</span>
                    <p className='text-black font-normal px-5'>{item.Num}</p>
                    <span className='cursor-pointer text-2xl' onClick={() => handleItemIncr(index)}>+</span>
                  </h1>
                </div>
                </div>
                <div>
                <p className='pl-5 pt-0 text-sm font-bold font-JosefinSans text-black  md:pl-44 md:text-2xl'>{item.Prix} Dt</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>No items in the cart</p>
      )}
    </div>
  );
}

export default ProductsList;
