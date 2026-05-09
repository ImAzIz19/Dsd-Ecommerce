import React from 'react'
import { useContext } from 'react';
import AccueilContext from '../../Context/AccueilData';

function ProduitsInfo() {
  const {p}=useContext(AccueilContext)
  console.log(p)
  return (
    <div className='max-w-[2000px] flax text-center text-wrap p-10 '>
        <h1 className='font-JosefinSans text-2xl font-semibold'>Informations complémentaires</h1>
        <div className='flex justify-between md:px-40'>
          <article className='text-start'>
            <h1>Dimensions</h1>
            <p>ND</p>
          </article>
          <article className='text-start'>
          <h1>Dimensions</h1>
          {p.dim?.map((dim, index) => (
            <p className='w-full' key={index} value={dim.dim}>{dim.dim}</p>
          ))}
          </article>
        </div>
        <div className=' border p-8 text-wrap md:flex justify-center'>
          <h1 className='font-JosefinSans px-8'>UGS :<span className='font-light'> ND</span></h1>
          <h1 className='font-JosefinSans'>Catégorie :<span className='font-light'> {p.chategory}</span></h1>
        </div>
    </div>
  )
}

export default ProduitsInfo