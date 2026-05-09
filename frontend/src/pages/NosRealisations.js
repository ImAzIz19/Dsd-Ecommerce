import React from 'react'
import NavMenu from '../component/NosRealisations-items/NavMenu'
import Header from '../component/NosRealisations-items/Header';
import { NosRealisationsProvider } from '../Context/NosRealisationsData';
function NosRealisations() {


  return (
    
      
        <>
          <NosRealisationsProvider>
            <Header title="Nos relisation"  />
            <NavMenu />
          </NosRealisationsProvider>
        </>
    
  )
}

export default NosRealisations