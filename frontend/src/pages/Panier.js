import React from 'react'
import ProductsList from '../component/Panier-items/ProductsList'
import Amount from '../component/Panier-items/Amount'
function Panier() {
  return (
    <div className='flex flex-wrap '>
      <ProductsList/>
      <Amount/>
    </div>
  )
}

export default Panier