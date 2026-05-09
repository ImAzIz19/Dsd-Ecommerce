import React from 'react'
import Nav from '../component/Header-items/Nav'
import Logo from '../component/Header-items/Logo'
import Icons from '../component/Header-items/icons'
import { HeaderProvider } from '../Context/HeaderData'
const Header = ({purchasedItemsList,setPurchasedItemsList}) => {
  return (
    <HeaderProvider>
      <div className='flex justify-between  paa py-10 items-center'>
          <Nav />
          <Logo/>
          <Icons purchasedItemsList={purchasedItemsList} setPurchasedItemsList={setPurchasedItemsList}/>
      </div>
    </HeaderProvider>   
  )
}

export default Header