import React, { createContext, useState,useEffect} from 'react';
import img1 from '../assets/AccueilProduct/CUFRUTA-400x300.jpg';
import img2 from '../assets/AccueilProduct/MEDIANA-400x300.jpg';
import img3 from '../assets/AccueilProduct/TIGUALA-400x300.jpg';
import img4 from '../assets/AccueilProduct/UTHINA-400x300.jpg';
import { useParams } from 'react-router-dom';
const AccueilContext = createContext({});

export const AccueilProvider = ({ children }) => {
    
    const title=useParams()

    const k=title.title
    
    const [p,setP]=useState({})

    const [products,setProducts]=useState([])

    const categoryNames = [...new Set(products.map(product => product.chategory))];

    const AccueilProducts = [
        {
            img: img1,
            name: 'TIGUALA',
            prix: '2152 – د.ت2474'
        },
        {
            img: img2,
            name: 'MEDIANA',
            prix: '1707 – د.ت1785'
        },
        {
            img: img3,
            name: 'UTHINA',
            prix: '1028'
        },
        {
            img: img4,
            name: 'CUFRUTA',
            prix: '2176 – د.ت2318'
        }
    ];

    const [hoveredIndex, setHoveredIndex] = useState(null);

    const handleMouseEnter = (index) => {
        setHoveredIndex(index);
    };

    const handleMouseLeave = () => {
        setHoveredIndex(null);
    };

    return (
        <AccueilContext.Provider value={{
            categoryNames,
            products,setProducts,
            k,
            setP,
            p,
            handleMouseEnter,
            handleMouseLeave,
            AccueilProducts,
            hoveredIndex, 
            setHoveredIndex
        }}>
            {children}
        </AccueilContext.Provider>
    );
};

export default AccueilContext;