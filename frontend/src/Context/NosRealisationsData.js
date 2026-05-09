import React, { createContext, useState } from 'react';
import img1 from '../assets/NosRealisation/IMG_8554-1-1024x768.jpeg';
import img2 from '../assets/NosRealisation/IMG_8554-1-1024x768.jpeg';
import img3 from '../assets/NosRealisation/IMG_8554-1-1024x768.jpeg';
import { useParams } from 'react-router-dom';


export const  NosRealisationsContext=createContext({})

export const NosRealisationsProvider =({children}) =>{
    const [selectedItem, setSelectedItem] = useState(null);
    const { id } = useParams();
    const itemId = parseInt(id); 
    const itemsImage = [
        { id: 1, img: [img1, img2, img3] },
        { id: 2, img: [img1, img2, img3] },
        { id: 3, img: [img1, img2, img3] },
        { id: 4, img: [img1, img2, img3] },
        { id: 5, img: [img1, img2, img3] },
    ];
    const items = [
        { id: 1, title: 'Bureau & comptoir', img: img1 },
        { id: 2, title: 'Cuisine', img: img1 },
        { id: 3, title: 'Laves mains collectifs', img: img1 },
        { id: 4, title: 'Salles de bain', img: img1 },
        { id: 5, title: 'Santé', img: img1 },
      ];

      const item = items.find((item) => item.id === itemId);
      const itemImage = itemsImage.find((item) => item.id === itemId);

      const handleItemFilter = (title) => {
        if (title === 'Tous') {
          setSelectedItem(null);
        } else {
          const selectedItem = items.find((item) => item.title === title);
          setSelectedItem(selectedItem);
        }
      };
    
    return(
        <NosRealisationsContext.Provider value={{
            handleItemFilter,items,selectedItem,setSelectedItem,itemImage,itemsImage,item
        }}>
            {children}
        </NosRealisationsContext.Provider>
    );
};