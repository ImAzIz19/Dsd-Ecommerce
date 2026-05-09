import React from 'react';
import Customheader from '../component/NosRealisationsDetails-items/Custom-header'
import CustomContent from '../component/NosRealisationsDetails-items/CustomContent';
import { NosRealisationsProvider } from '../Context/NosRealisationsData';

function NosRealisationsDetails( ) {



  return (
      <>
        <NosRealisationsProvider>
          <Customheader  />
          <CustomContent/>
        </NosRealisationsProvider>
      </>
  );
}

export default NosRealisationsDetails;
