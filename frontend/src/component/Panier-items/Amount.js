import React, { useContext } from 'react'
import PanierContext from '../../Context/PanierData';
import { Link } from 'react-router-dom';

function Amount() {
    const {calculateSubtotal}=useContext(PanierContext)
  return (
    <div className='border-black border-t-4 px-5 mt-5 w-full md:w-[30%]  '>
        <p className='font-bold text-xl text-black'>Sous-total :</p>
        <p className='font-bold text-xl text-black'>{calculateSubtotal()} Dt</p>
        <div>
        <Link to='/commander'><button className='px-16 py-4 border text-xs font-JosefinSans font-bold bg-black text-white w-full'>COMMANDER</button></Link>
        </div>
    </div>
  )
}

export default Amount