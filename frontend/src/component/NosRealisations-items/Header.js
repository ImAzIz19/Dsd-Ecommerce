import React from 'react'
import { Link } from 'react-router-dom';

function Header({title}) {
  return (
    <div className='max-w-[2000px] '>
      <div className='text-center pt-5 py-20 w-full'>
        <p><Link to='/'>Accueil </Link>/ {title}</p>
        <h1 className='font-bold text-4xl md:text-5xl lg:text-6xl font-JosefinSans text-black pt-3	'>{title}</h1>
      </div>
    </div>
  )
}

export default Header