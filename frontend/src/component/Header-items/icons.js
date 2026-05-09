import React, { useContext, useState } from 'react';
import { IoIosSearch } from 'react-icons/io';
import { AiOutlineShoppingCart } from 'react-icons/ai';
import { IoClose } from 'react-icons/io5';
import { MdOutlineAccountCircle } from "react-icons/md";
import HeaderContext from '../../Context/HeaderData';
import PanierContext from '../../Context/PanierData';
import { useNavigate } from 'react-router-dom';
import AuthContext from "../../Context/AuthProvider"; 
import axios from '../../services/api/axios'; 

const Icons = () => {
  const { Search, togglePopoverSearch } = useContext(HeaderContext);
  const {
    purchasedItemsList,
    cartOpen,
    handleCartClicking,
    handleItemIncr,
    handleItemDecr,
    calculateSubtotal,
    deleteItemPurshed
  } = useContext(PanierContext);

  const { auth, setAuth } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false); 
  const navigate = useNavigate();

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const handleIconClick = () => {
    if (auth?.accessToken) {
      toggleMenu(); 
    } else {
      navigate('/mon-Compte'); 
    }
  };

  const handleLogout = async () => {
    try {
      await axios.get('/logout',  { withCredentials: true });

      setAuth({ username: '', password: '', roles: [], accessToken: '' });
      navigate('/mon-Compte'); 
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  return (
    <div className='icons'>
      <MdOutlineAccountCircle
        className='w-6 h-6 mr-1 cursor-pointer hidden lg:block'
        onClick={handleIconClick}
      />
      {menuOpen && auth?.accessToken && (
        <div className="absolute right-0 mt-2 w-48 bg-red-500 border border-gray-200 rounded-md shadow-lg">
          <ul>
            {auth?.roles.includes(5150) ? (
              <>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={() => navigate('/dashbord/Dashboard')}>Dashboard</li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={handleLogout}>Disconnect</li>
              </>
            ) : (
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={handleLogout}>Disconnect</li>
            )}
          </ul>
        </div>
      )}

      <IoIosSearch className='w-6 h-6 cursor-pointer' onClick={togglePopoverSearch} />
      <div className='relative'>
        <AiOutlineShoppingCart className='w-6 h-6 cursor-pointer' onClick={handleCartClicking} />
        <div className='absolute bg-black text-white text-sm rounded-3xl w-5 text-center -top-2 left-5'>
          {purchasedItemsList.length}
        </div>
      </div>

      {Search && (
        <div className='fixed top-0 right-0 w-full h-1/2 bg-white flex flex-wrap z-10'>
          <IoClose onClick={togglePopoverSearch} className='w-8 h-8 absolute top-20 right-20' />
          <div className='w-full mt-28 relative grid justify-items-center'>
            <div>
              <label htmlFor='text' className='font-JosefinSans text-sm opacity-60 relative start-0'>
                QU'EST CE QUE VOUS CHERCHEZ ?
              </label>
            </div>
            <input type='text' className='textinpute' placeholder='Tapez...' />
          </div>
        </div>
      )}

      {cartOpen && (
        <div className='fixed top-0 right-0 w-[90%] md:w-[50%] lg:w-[40%] h-full bg-white flex-col z-10'>
          <IoClose onClick={handleCartClicking} className='w-8 h-8 absolute top-10 right-10' />
          {purchasedItemsList.length > 0 ? (
            <div className='overflow-y-auto h-[calc(100%-4rem)] p-8 lg:p-5 lg:pl-20 lg:pt-16 lg:pb-0'>
              {purchasedItemsList.map((item, index) => (
                <div key={item.id} className='flex p-8 lg:p-5 lg:pl-20 lg:pt-16 lg:pb-0'>
                  <div className='relative'>
                    <img src={item.img} alt='' className='w-16 h-12 lg:w-24 lg:h-20' />
                    <IoClose className='absolute w-4 h-4 -top-2 -left-2 hover:rounded-xl hover:bg-black hover:text-white' onClick={() => deleteItemPurshed(index)} />
                  </div>
                  <div className='h-20'>
                    <h1 className='pl-5 p-0 lg:text-xl'>{item.Name}</h1>
                    <div className='pl-5 pt-0'>
                      <h1 className='flex items-center'>
                        <span className='cursor-pointer text-2xl' onClick={() => handleItemDecr(index)}>-</span>
                        <p className='text-black font-normal px-5'>{item.Num}</p>
                        <span className='cursor-pointer text-2xl' onClick={() => handleItemIncr(index)}>+</span>
                      </h1>
                    </div>
                    <p className='pl-5 pt-0 text-sm font-bold font-JosefinSans text-black lg:text-base'>{item.Prix} Dt</p>
                  </div>
                </div>
              ))}
              <div className='border-black border-t-4 px-3 mx-8 flex justify-between mt-5'>
                <p className='font-bold text-xl text-black'>Sous-total :</p>
                <p className='font-bold text-xl text-black'>{calculateSubtotal()} Dt</p>
              </div>
              <div className='flex flex-wrap  p-10'>
                <button 
                  className='px-16 py-4 border text-xs font-JosefinSans font-bold hover:text-gray-400' 
                  onClick={() => navigate('/panier')}
                >
                  VOIR LE PANIER
                </button>
                <button className='px-16 py-4 border text-xs font-JosefinSans font-bold bg-black text-white'>COMMANDER</button>
              </div>
            </div>
          ) : (
            <div className='p-8'>Cart is empty</div>
          )}
        </div>
      )}
    </div>
  );
};

export default Icons;
