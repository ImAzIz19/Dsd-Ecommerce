import React from 'react'
import { useContext } from "react";
import CommanderContext from "../../Context/CommanderData";
function VerificationDeCommande() {
    const {  handleSubmit } = useContext(CommanderContext);
  return (
    <div className='max-w-[2000px] flex flex-wrap p-5'>
        <p className='w-full font-JosefinSans text-base text-wrap'>Vos données personnelles seront utilisées pour traiter votre commande, soutenir votre expérience sur ce site Web et à d'autres fins décrites dans notre <a href="" className='underline underline-offset-4 cursor-pointer font-normal text-black	'>politique de confidentialité.</a></p>
        <div className="pt-6">
            <label className="flex items-center space-x-3">
            <input type="checkbox" className="form-checkbox h-5 w-5 text-blue-600" id="example-checkbox" />
            <span className="text-gray-700">J'ai lu et j'accepte conditions *</span>
            </label>

        </div>
        <div className='flex justify-center w-full'>
            <button className='px-16 py-4 border text-xs font-JosefinSans font-bold bg-black text-white w-full' onClick={handleSubmit}>COMMANDER</button>
        </div>

    </div>
  )
}

export default VerificationDeCommande