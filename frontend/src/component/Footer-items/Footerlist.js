import React, { useEffect } from 'react';
import Copyright from './Copyright';
import { Link } from 'react-router-dom'


function Footerlist() {


  return (
    <div className='max-w-[2000px] w-full m-auto py-10 px-10 relative bg-main' >
      <div className='flex flex-wrap border-b'>
        <div className='w-[100%] lg:w-[25%] py-8'>
          <ul>
            <Link to='lamarque'><li>La marque</li></Link>
            <Link to='contact'><li>Contact</li></Link>
          </ul>
        </div>
        <div className='w-[100%] lg:w-[25%] py-8'>
          <ul>
            <a href=""><li>CGV</li></a>
          </ul>
        </div>
        <div className='w-[100%] lg:w-[25%] py-8'>
          <ul>
            <Link to="/categorie-produit/Vasques-à-Poser"><li>Vasques à Poser</li></Link>
            <Link to="/categorie-produit/Receveurs-De-Douche"><li>Receveurs De Douche</li></Link>
            <Link to="/categorie-produit/Baignoires"><li>Baignoires</li></Link>
          </ul>
        </div>
        <div className='w-[100%] lg:w-[25%] py-8'>
          <ul>
            <Link to="/categorie-produit/Vasques-Suspendues"><li>Vasques Suspendues</li></Link>
            <Link to="/categorie-produit/Vasques-Monolitiques"><li>Vasques Monolitiques</li></Link>
            <Link to="/produits"><li>Tous nos produits</li></Link>
          </ul>
        </div>
      </div>
      <Copyright />
    </div>
  );
}

export default Footerlist;
