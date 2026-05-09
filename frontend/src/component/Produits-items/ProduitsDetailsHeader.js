import React, { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import PanierContext from '../../Context/PanierData';
import axios from "../../services/api/axios";
import AnimatedSlider from './AnimatedSlideForProduct';
import AccueilContext from '../../Context/AccueilData';
function ProduitsDetailsHeader() {
    const { purchasedItemsList, setPurchasedItemsList } = useContext(PanierContext);
    const [dimprix, setDimprix] = useState(null);
    const [selectedOption, setSelectedOption] = useState("x");
    const [itemNumber, setItemNumber] = useState(1);
    const {p,setP,k}=useContext(AccueilContext)

    useEffect(() => {
        const getProducts = async () => {
            try {
                const response = await axios.get(`/products/name/${k}`, {
                    headers: { 'Content-Type': 'application/json' }
                });
                console.log(p)
                setP(response.data);
            } catch (error) {
                console.error('Error fetching product details:', error);
            }
        };

        getProducts();
    },[]); 
    const productImg = [{ url: p.img }, { url: p.plan }];
    
    const handlePrixChange = (event) => {
        const selectedDim = p.dim?.find(dim => dim.dim === event.target.value);
        setDimprix(selectedDim ? selectedDim.prix : null);
        setSelectedOption(event.target.value);
    };

    const handleClearSelection = () => {
        setDimprix(null);
        setSelectedOption("x");
    };

    const itemdec = () => {
        if (itemNumber > 1) {
            setItemNumber(itemNumber - 1);
        }
    };

    const iteminc = () => {
        setItemNumber(itemNumber + 1);
    };

    const handleAddToCart = () => {
        if (selectedOption === "x") {
            alert("Veuillez sélectionner des options du produit avant de l’ajouter à votre panier.");
        } else {
            const itemPurchased = {
                img: p.img,
                Name: p.Name,
                Prix: dimprix,
                Num: itemNumber
            };            
            setPurchasedItemsList([...purchasedItemsList, itemPurchased]);
        }
    };

    return (
        <div className="max-w-[2000px] flex flex-wrap">
            <div className='w-full md:w-[50%]'>
                <AnimatedSlider slides={productImg} />
            </div>
            <div className='w-full md:w-[50%]'>
                <div className='text-start pt-5 px-8 w-full'>
                    <p><Link to='/'>Accueil </Link>/ {p.chategory}</p>
                    <h1 className='font-bold text-4xl md:text-5xl lg:text-6xl font-JosefinSans text-black pt-3'>{p.name}</h1>
                </div>
                <div className='flex justify-start'>
                    <div className='w-full'>
                        <div className='w-24 h-10 bg-black mx-8'></div>
                        <div className='ml-8 mt-3'>
                            <select
                                id="option-select"
                                className='py-3 pl-4 pr-8 md:pr-20 border border-black font-JosefinSans'
                                value={selectedOption}
                                onChange={handlePrixChange}
                            >
                                <option value="x" disabled>Choix des Option</option>
                                {p.dim?.map((dim, index) => (
                                    <option className='w-full' key={index} value={dim.dim}>{dim.dim}</option>
                                ))}
                            </select>
                            {selectedOption !== "x" && (
                                <p
                                    className='py-3 px-4 font-JosefinSans cursor-pointer font-normal'
                                    onClick={handleClearSelection}
                                >
                                    Clear Option
                                </p>
                            )}
                        </div>
                    </div>
                </div>
                {dimprix && (
                    <div className='text-center text-wrap'>
                        <h1 className='font-JosefinSans text-xl font-bold'>Prix: {dimprix} dt</h1>
                        <p className='text-base'>Disponible sur commande</p>
                    </div>
                )}
                <div className='flex flex-wrap justify-center mt-4 p-5'>
                    <h1 className='flex items-center'>
                        <span className='cursor-pointer text-2xl' onClick={itemdec}>-</span>
                        <p className='text-black font-normal px-5'>{itemNumber}</p>
                        <span className='cursor-pointer text-2xl' onClick={iteminc}>+</span>
                    </h1>
                    <button
                        className={`w-full border p-3 font-JosefinSans ${selectedOption === "x" ? 'bg-gray-300 cursor-not-allowed' : 'bg-black text-white cursor-pointer'}`}
                        onClick={handleAddToCart}
                    >
                        Ajouter Au Panier
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProduitsDetailsHeader;
