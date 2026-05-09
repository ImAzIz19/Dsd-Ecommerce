import React,{useState} from 'react'
import ProduitsDetailsHeader from '../component/Produits-items/ProduitsDetailsHeader'
import ProduitsInfo from '../component/Produits-items/ProduitsInfo'
import { AccueilProvider } from '../Context/AccueilData'

function ProduitsDetails() {

  return (
    <>
      <AccueilProvider>
        <ProduitsDetailsHeader    />
        <ProduitsInfo />
      </AccueilProvider>
    </>
  )
}

export default ProduitsDetails