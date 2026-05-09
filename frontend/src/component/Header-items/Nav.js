import React, { useContext, useState } from 'react';
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { Link } from 'react-router-dom';
import HeaderContext from '../../Context/HeaderData';
import { AiOutlineMenu } from "react-icons/ai";
import { IoClose } from 'react-icons/io5';
import {motion} from 'framer-motion'
const Nav = () => {
    const { togglePopover, isOpen } = useContext(HeaderContext);
    const [navOpen, setNavOpen] = useState(false);
    const [x, setX] = useState(false);
    
    const handleNavOpen = () => {
        setNavOpen(!navOpen);
    };

    const handleXclick = () => {
        setX(!x);
    };

    return (
        <div>
            <AiOutlineMenu className='w-[20px] h-[14px] lg:hidden' onClick={handleNavOpen}  />
            {
                navOpen && (
                    <div className='w-[80%] md:w-[50%] h-full bg-white z-10 fixed top-0 left-0 pl-8 '>
                        <IoClose onClick={handleNavOpen} className='w-5 h-5 absolute top-10 right-10' />
                        <div className='top-24 absolute'>
                            <ul>
                                <li className='navStyle'><Link to='/'>Accueil</Link></li>
                                <li className='navStyle'><Link to='/lamarque'>La marque</Link></li>
                                <li className="navStyle">
                                    <Link to='/produits'>
                                        <div className='flex' onClick={handleXclick}>
                                            <span>Produits</span>
                                            <span className="ml-1">
                                                <MdOutlineKeyboardArrowDown />
                                            </span>
                                            {x && (
                                                <div  className="transition duration-500 mt-5 w-80 z-20 relative -left-36">
                                                    <ul className="p-6 space-y-0">
                                                        <Link to="/categorie-produit/Vasques-Suspendues" key="Vasques-Suspendues">
                                                            <li className="sous-list hover:bg-gray-100 cursor-pointer p-2">Vasques Suspendues</li>
                                                        </Link>
                                                        <Link to="/categorie-produit/Vasques-à-Poser" key="Vasques-à-Poser">
                                                            <li className="sous-list hover:bg-gray-100 cursor-pointer p-2">Vasques à Poser</li>
                                                        </Link>
                                                        <Link to="/categorie-produit/Vasques-Monolitiques" key="Vasques-Monolitiques">
                                                            <li className="sous-list hover:bg-gray-100 cursor-pointer p-2">Vasques Monolitiques</li>
                                                        </Link>
                                                        <Link to="/categorie-produit/Receveurs-De-Douche" key="Receveurs-De-Douche">
                                                            <li className="sous-list hover:bg-gray-100 cursor-pointer p-2">Receveurs De Douche</li>
                                                        </Link>
                                                        <Link to="/categorie-produit/Baignoires" key="Baignoires">
                                                            <li className="sous-list hover:bg-gray-100 cursor-pointer p-2">Baignoires</li>
                                                        </Link>
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    </Link>
                                </li>
                                <li className='navStyle'><Link to='/nosrealisations'>Nos réalisations</Link></li>
                                <li className='navStyle'><Link to='/contact'>Contact</Link></li>
                            </ul>
                            <div className='border-t-4 border-black mt-60'>
                                <p>contact@mail.com</p>
                                <p>Tel : 51 722 015</p>
                            </div>
                        </div>
                    </div>
                )
            }
            <ul className='nav hidden lg:flex'>
                <li className='menuStyle'><Link to='/'>Accueil</Link></li>
                <li className='menuStyle'><Link to='/lamarque'>La marque</Link></li>
                <li className="menuStyle" onMouseEnter={togglePopover} onMouseLeave={togglePopover}>
                    <Link to='/produits'>
                        <div className='flex relative items-center'>
                            <span>Produits</span>
                            <span className="ml-1">
                                <MdOutlineKeyboardArrowDown />
                            </span>
                            {isOpen && (
                                <div className="transition duration-500 mt-2 w-80 bg-white shadow-lg z-20 absolute top-8">
                                    <ul className="p-6 space-y-0">
                                        <Link to="/categorie-produit/Vasques-Suspendues" key="Vasques-Suspendues">
                                            <li className="sous-list hover:bg-gray-100 cursor-pointer p-2">Vasques Suspendues</li>
                                        </Link>
                                        <Link to="/categorie-produit/Vasques-à-Poser" key="Vasques-à-Poser">
                                            <li className="sous-list hover:bg-gray-100 cursor-pointer p-2">Vasques à Poser</li>
                                        </Link>
                                        <Link to="/categorie-produit/Vasques-Monolitiques" key="Vasques-Monolitiques">
                                            <li className="sous-list hover:bg-gray-100 cursor-pointer p-2">Vasques Monolitiques</li>
                                        </Link>
                                        <Link to="/categorie-produit/Receveurs-De-Douche" key="Receveurs-De-Douche">
                                            <li className="sous-list hover:bg-gray-100 cursor-pointer p-2">Receveurs De Douche</li>
                                        </Link>
                                        <Link to="/categorie-produit/Baignoires" key="Baignoires">
                                            <li className="sous-list hover:bg-gray-100 cursor-pointer p-2">Baignoires</li>
                                        </Link>
                                    </ul>
                                </div>
                            )}
                        </div>
                    </Link>
                </li>
                <li className='menuStyle'><Link to='/nosrealisations'>Nos réalisations</Link></li>
                <li className='menuStyle'><Link to='/contact'>Contact</Link></li>
            </ul>
        </div>
    );
};

export default Nav;
