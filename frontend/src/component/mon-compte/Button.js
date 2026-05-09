import React from 'react';

function Button({ createAccount, setCreateAccount ,handleSubmit }) {
  return (
    <div className='p-5 lg:px-80'>
      <button
        className='w-full border border-black py-4 font-JosefinSans font-semibold text-xs bg-black text-white'
        onClick={handleSubmit}
      >
        {createAccount ? 'Créer un compte' : 'Se connecter'}
      </button>
      <p className='w-full text-center py-5 text-black'>or</p>
      <button
        className='w-full border border-black py-4 font-JosefinSans font-semibold text-xs mb-20'
        onClick={setCreateAccount}
      >
        {createAccount ? 'SE CONNECTER' : 'CRÉER UN COMPTE'}
      </button>
    </div>
  );
}

export default Button;
