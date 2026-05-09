import React from 'react'
import { Link } from 'react-router-dom'
function Descoverus() {
  return (
    <Link to='lamarque'>
    <div className='max-w-[2000px] w-full m-auto py-5 px-20 relative flex justify-center	'>
      
        <article className='text-wrap text-center sm:w-[100%] md:w-[90%] lg:w-[50%]'>
            <h1 className='text-xl md:text-4xl lg:font-JosefinSans text-black font-bold lg:text-5xl'>La ligne directrice des designs de nos produits est la mise en valeur des capacités uniques du  matériau,</h1>
            <p className='text-sm md:text-md lg:text-xl font-JosefinSans  text-main font-normale pt-8'>notamment la maniabilité donnant naissance à des possibilités infinies de façonnage anguleux ou courbé, des surfaces parfaitement plates et brillantes et des arêtes vives et fines.</p>
            <button className='mt-10 border-2 border-black bg-white font-JosefinSans lg:text-sm md:text-xs text-center  text-black transition-opacity duration-500 hover:bg-black hover:text-white	p-6'>DECOUVREZ LA MARQUE</button>
        </article>
      
    </div>
    </Link>
  )
}

export default Descoverus