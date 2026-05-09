import React from 'react'
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
function SocielMedia() {
  return (
    <ul className='flex justify-center  '>
        <a href=""><li><FaFacebookF className='w-10 h-6 mx-3 ' /></li></a>
        <a href=""><li> <FaInstagram className='w-10 h-6 mx-3'/> </li></a>
    </ul>
  )
}

export default SocielMedia