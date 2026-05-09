import React from 'react';

function DataInpute({ createAccount,username,setUsername,email, setEmail, password, setPassword, errors }) {
  return (
    <div>
      <div className='p-5 lg:px-80'>
        <form>
          <div className='mb-5'>
            <label htmlFor="email">E-mail *</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full p-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded`}
            />
            {errors.email && <p className="text-red-500">{errors.email}</p>}
          </div>
          {createAccount && (
            <div className='mb-5'>
              <label htmlFor="username">Identifiant *</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={`w-full p-2 border ${errors.username ? 'border-red-500' : 'border-gray-300'} rounded`}
              />
              {errors.username && <p className="text-red-500">{errors.username}</p>}
            </div>
          )}
          <div>
            <label htmlFor="password">Mot de passe *</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full p-2 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded`}
            />
            {errors.password && <p className="text-red-500">{errors.password}</p>}
          </div>
        </form>
        {!createAccount && (
          <div className='text-center pt-5'>
            <a href="#" className='font-JosefinSans'>Mot de passe perdu ?</a>
          </div>
        )}
      </div>
    </div>
  );
}

export default DataInpute;
