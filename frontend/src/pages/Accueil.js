import React from 'react'
import AnimatedSlider from '../component/Accueil-items/AnimatedSlider'
import ProductCategorie from '../component/Accueil-items/ProductCategorie'
import CustomStyle from '../component/Accueil-items/CustomStyle'
import Descoverus from '../component/Accueil-items/Descoverus'
import VisiteUs from '../component/Accueil-items/VisiteUs'
import { AccueilProvider } from '../Context/AccueilData'
function Accueil() {
  const slidesImge = [
    {
      url: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2620&q=80',
    },
    {
      url: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2670&q=80',
    }
  ]  
  

  return (
    <>
        <AccueilProvider  >
          <AnimatedSlider  slides={slidesImge}/>
          <ProductCategorie/>
          <CustomStyle/>
          <Descoverus/>
          <VisiteUs/>
        </AccueilProvider>
    </>
  )
}

export default Accueil