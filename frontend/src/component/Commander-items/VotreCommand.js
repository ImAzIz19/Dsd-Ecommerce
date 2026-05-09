import React, { useContext } from 'react'
import PanierContext from '../../Context/PanierData'
function VotreCommand() {
    const {purchasedItemsList,calculateSubtotal}=useContext(PanierContext)
  return (
    <div className='max-w-[2000px] flex flex-wrap p-5 border-dashed border-2 m-1 '>
        <h1 className='text-3xl font-semibold text-wrap w-full mb-8 md:m-0'>Votre commande</h1>
        {purchasedItemsList.map((item, index) => (
          <div key={item.id} className='flex flex-wrap w-full items-center p-2'>
              <img src={item.img} alt="" className='w-20 h-10 mr-4' />
              <h1 className='pr-4 text-2xl'>{item.Name}</h1>
              <h1 className='pr-4 text-2xl'>{item.Prix}</h1>
          </div>
        ))}
        <div className='justify-between w-full'>
        <p className='font-bold text-xl text-black'>Sous-total :</p>
        <p className='font-bold text-xl text-black'>{calculateSubtotal()} Dt</p>
        </div>
        <div className='border-dashed border-2 p-6 w-full mt-4'>
          <h1 className='text-base font-JosefinSans'>Paiement a la livraison</h1>
        </div>
    </div>
  )
}

export default VotreCommand