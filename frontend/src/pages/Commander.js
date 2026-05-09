import React from 'react'
import Formulaire from '../component/Commander-items/Formulaire'
import VotreCommand from '../component/Commander-items/VotreCommand'
import VerificationDeCommande from '../component/Commander-items/VerificationDeCommande'
import {CommanderProvider} from '../Context/CommanderData'
function Commander() {
  return (
    <CommanderProvider>
    <div className='flex flex-wrap'>
        <Formulaire />
        <div className='flex flex-wrap w-full md:w-[50%]'>
        <VotreCommand/>
        <VerificationDeCommande/>
        </div>
    </div>
    </CommanderProvider>
  )
}

export default Commander