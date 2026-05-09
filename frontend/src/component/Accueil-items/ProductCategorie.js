import React from 'react'
import { Link } from 'react-router-dom'
import image1 from '../../assets/categorie/ambiance2-400x133.jpg'
import image2 from '../../assets/categorie/baig-1-1-400x133.jpg'
import image3 from '../../assets/categorie/RD-400x133.jpg'
import image4 from '../../assets/categorie/Vasque-à-poser-400x133.jpg'
import image5 from '../../assets/categorie/vasque-monolithique-400x133.jpg'

function ProductCategorie() {
    const Categories = [
        {
            img: image1,
            productNumber: 22,
            name: 'Vasques Suspendues'
        },
        {
            img: image2,
            productNumber: 7,
            name: 'Vasques a Poser'
        },
        {
            img: image3,
            productNumber: 5,
            name: 'Vasques Monolitiques'
        },
        {
            img: image4,
            productNumber: 6,
            name: 'Receveurs De Douche'
        },
        {
            img: image5,
            productNumber: 2,
            name: 'Baignoires'
        }
    ]

    return (
        <div className='max-w-[2000px] w-full m-auto py-16 px-20 relative'>
            <div className='flex flex-wrap top-4 py-2 sm:justify-center'>
                {Categories.map((categorie, categorieIndex) => (
                        <div className='sm:w-[50%] md:w-[33%] lg:w-[25%] xl:w-[20%] text-2xl cursor-pointer px-[25px] pb-[25px]'>
                            <Link key={categorieIndex} to={`/categorie-produit/${categorie.name}`}>
                            <img src={categorie.img} alt={categorie.name} className='hover:scale-125 transition-transform duration-500' />
                            <p className='font-JosefinSans text-base pt-5 text-gray-400'>{categorie.productNumber} produits</p>
                            <p className='font-JosefinSans font-semibold text-main'>{categorie.name}</p>
                            </Link>

                        </div>
                ))}
            </div>
        </div>
    )
}

export default ProductCategorie
