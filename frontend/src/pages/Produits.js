import React from 'react'
import { useParams } from 'react-router-dom'
import Main from '../component/General-Component/Main';
import Header from '../component/NosRealisations-items/Header';

function Produits() {
    const {title}=useParams()
  return (
    <>
        <Header title={title} />
        <Main/>
    </>
  )
}

export default Produits