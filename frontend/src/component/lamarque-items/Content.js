import React,{useEffect,useState} from 'react'
import img1 from '../../assets/Lamarqur/baig.jpg'
function Content() {

  return (
    <div className='max-w-[2000px] '>
         <div className='w-full px-5 py-16 text-center mt-[60] text-wrap	'>
          <h1 className='font-JosefinSans text-base mb-6 font-normal md:text-xl py-1	text-gray-500'>Accueil / La marque</h1>
          <p className='font-JosefinSans font-bold text-4xl md:text-5xl	text-main'>La marque</p>
        </div>
        <div className='w-full  px-[24px]  md:p-[30px]  flex flex-wrap'>
          <div className='w-full  md:w-[50%]  px-2 md:px-4  '>
            <img src={img1} className='h-full'  />
          </div>
          <div className='w-full md:w-[50%] p-[83px] xl:px-[175px] 	'>
            <h1 className='marqueheader mb-5'> Les produits sanitaires Bararus sont l’œuvre de designers d’un fin gout artistique,</h1>
            <p className='marquepara mb-5'> d’ingénieurs  maitrisant les matériaux et leurs propriétés mécaniques, et d’artisans habiles et doués.</p>
            <p className='marquepara border-b pb-14 border-dddd md:border-0 md:pb-0 '>Le matériau  principal est le solid surface, produit majoritairement à base minérale liée à la résine. Cette recette  ingénieuse produit des surfaces intrinsèquement brillantes, une excellente étanchéité à l’eau et une  bonne résistance thermique. </p>
          </div>
        </div>
        <div className='w-full  p-[24px] pt-0 md:px-[30px]  flex flex-wrap'>
          <div className='w-full md:w-[50%] p-[83px] xl:px-[175px] 	'>
            <h1 className='marqueheader mb-5'> La ligne directrice des designs de nos produits est la mise en valeur des capacités uniques du  matériau,</h1>
            <p className='marquepara mb-5'>notamment la maniabilité donnant naissance à des possibilités infinies de façonnage anguleux ou courbé, des surfaces parfaitement plates et brillantes et des arêtes vives et fines. </p>
            <p className='marquepara     '>La manufacture de nos produits sanitaires est à la fois humainement soignée et machinalement  précise. Nos artisans emploient les meilleurs outillages technologiques et assurent une haute finition  et un strict contrôle qualité. </p>
          </div>
          <div className='w-full  md:w-[50%]  px-2 md:px-4  '>
            <img src={img1} className='h-full'  />
          </div>

        </div>
    </div>
  )
}

export default Content