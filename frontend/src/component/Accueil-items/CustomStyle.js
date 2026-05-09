import React, { useContext } from 'react';
import { Link } from 'react-router-dom';

import ChoixDesOption from '../Button/ChoixDesOption';
import AccueilContext from '../../Context/AccueilData';

function CustomStyle() {
    const { handleMouseEnter, handleMouseLeave, AccueilProducts, hoveredIndex, setHoveredIndex } = useContext(AccueilContext);

    return (
        <div className='max-w-[2000px] w-full m-auto py-16 px-20 relative'>
            <article className='text-wrap text-center'>
                <h1 className='text-xl md:text-3xl lg:font-JosefinSans text-main font-semibold'>Donnez du style à votre salle de bain</h1>
                <p className='font-JosefinSans font-normal text-xl pt-2 mb-12 text-gray-400'>Découvrez notre gamme de produits</p>
            </article>
            <div className='top-4 flex flex-wrap py-2 sm:mx-[9px] lg:mx-[15px] xl:mx-[20px]'>
                {AccueilProducts.map((produit, produitIndex) => (
                    <div
                        key={produitIndex}
                        className='sm:w-[50%] md:w-[50%] lg:w-[33%] xl:w-[25%] text-2xl cursor-pointer px-[30px] pb-[30px]'
                        onMouseEnter={() => handleMouseEnter(produitIndex)}
                        onMouseLeave={handleMouseLeave}
                    >
                        <Link to={`/produits/${produit.name}`} className='block'>
                            <div className='relative'>
                                <img
                                    src={produit.img}
                                    alt={produit.name}
                                    className='w-full transition-transform duration-500'
                                />
                                <ChoixDesOption produitIndex={produitIndex} hoveredIndex={hoveredIndex} />
                            </div>
                            <p className='font-JosefinSans text-base pt-5 text-gray-400'>{produit.prix}</p>
                            <p className='font-JosefinSans font-semibold text-main'>{produit.name}</p>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CustomStyle;
