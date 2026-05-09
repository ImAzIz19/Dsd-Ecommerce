import React from 'react'

import { FaCcVisa } from "react-icons/fa";
import { FaCcMastercard } from "react-icons/fa";
import { FaCcAmex } from "react-icons/fa6";
import SocielMedia from '../Sociel-Media-icon/SocielMedia';
function Copyright() {
  return (
    <div className=' flex flex-wrap  lg:justify-between'>
    <div className=' w-[100%] py-12 lg:w-[33%] ' >
      <SocielMedia/>
    </div>
    <div className=' w-[100%] p-8 text-center	 lg:w-[33%] '>
      <p className='text-white font-JosefinSans text-lg font-normal pb-2' >&copy; 2022 Bararus. All rights reserved</p>
      <p className='text-white font-JosefinSans text-lg font-normal pb-2'>Powered By HOMY SARL</p>
    </div>
    <div className=' w-[100%] py-12 lg:w-[33%]'>
      <ul className='flex justify-center'>
        <li><FaCcVisa className='w-10 h-10 mx-3' /></li>
        <li><FaCcMastercard className='w-10 h-10 mx-3 ' /></li>
        <li><FaCcAmex className='w-10 h-10 mx-3' /></li>
      </ul>
    </div>
  </div>
  )
}

export default Copyright