import React, { useContext } from 'react';
import Header from '../component/NosRealisations-items/Header';
import CategorieSwitch from '../component/Produits-items/CategorieSwitch';
import Main from '../component/General-Component/Main';
import { AccueilProvider } from '../Context/AccueilData'

function ProduitsCategorie() {
    


    return (
        <>
        <AccueilProvider>
            <Header title="Produits" />
            <CategorieSwitch  />
            <Main />
        </AccueilProvider>
        </>
    );
}

export default ProduitsCategorie;
