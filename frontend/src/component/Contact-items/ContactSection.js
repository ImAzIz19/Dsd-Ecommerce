import React from 'react'
import bgimg from '../../assets/Contact/bgimg.webp'
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

function ContactSection() {
  return (
    <div className='max-w-[2000px] flex flex-wrap'>
        <div className='w-full h-[500px] lg:w-[75%] lg:h-[766px]'>
            <img src={bgimg} alt="" className='w-full h-full'/>
        </div>
        <div className='w h-full lg:w-[25%] pl-10 pt-8'>
            <h1 className='text-black font-bold text-5xl'>Contact</h1>
            <br />
            <h3 className='text-black font-semibold text-2xl' >Adresse</h3>
            <p>15 rue Abou El Mouhajer</p>
            <p>2036 La Soukra</p>
            <p>Ariana – Tunisie</p>
            <br />
            <h3 className='text-black font-semibold text-2xl'>Email</h3>
            <p>contact@bararus.com</p>
            <br />
            <h3 className='text-black font-semibold text-2xl'>Téléphone</h3>
            <p>51 722 015 - 51 722 016</p>
            <p>Lun – Sam: 09:00 – 17:00</p>
            <ul className='flex pt-8  '>
            <a href=""><li><FaFacebookF className='w-10 h-6 mx-3 ' /></li></a>
            <a href=""><li> <FaInstagram className='w-10 h-6 mx-3'/> </li></a>
    </ul>
        </div>
    </div>
  )
}

export default ContactSection