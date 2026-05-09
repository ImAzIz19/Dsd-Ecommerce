import React from 'react';

import { useContext } from 'react';

import { NosRealisationsContext } from '../../Context/NosRealisationsData';
function CustomContent({ id }) {
    
    const {itemImage} =useContext(NosRealisationsContext)

    
   

    return (
        <div className='max-w-[2000px]'>
            <div className="flex flex-wrap p-2  md:px-10 lg:px-40">
                {itemImage.img.map((img, index) => (
                    <div key={index} className="p-2 w-[50%] md:w-[33.33333333333%]">
                        <div>
                            <img className="w-full" src={img} alt={`img-${index}`} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CustomContent;
