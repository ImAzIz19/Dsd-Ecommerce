import React, { useState, useContext } from 'react';
import Header from '../component/NosRealisations-items/Header';
import DataInpute from '../component/mon-compte/DataInpute';
import Button from '../component/mon-compte/Button';
import axios from '../services/api/axios';
import AuthContext from "../Context/AuthProvider";
import { useNavigate, useLocation } from 'react-router-dom';

function MonCompte() {
  const [createAccount, setCreateAccount] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [errMsg, setErrMsg] = useState('');
  const { setAuth } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const REGISTER_URL = '/register';
  const LOGIN_URL = '/auth';

  const handleCreateAccount = () => {
    setCreateAccount(!createAccount);
    setUsername('');
    setEmail('');
    setPassword('');
    setErrors({});
    setErrMsg('');
  };

  const validateForm = () => {
    const validationErrors = {};
    if (createAccount && !username.trim()) {
      validationErrors.username = "Le nom d'utilisateur est requis";
    }
    if (!email.trim()) {
      validationErrors.email = "L'e-mail est requis";
    }
    if (!password) {
      validationErrors.password = "Le mot de passe est requis";
    }
    return validationErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const url = createAccount ? REGISTER_URL : LOGIN_URL;
    const data = createAccount ? { username, email, password } : { email, password };

    try {
      const response = await axios.post(url, JSON.stringify(data), {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true
      });

      if (createAccount) {
        console.log(response?.data);
        handleCreateAccount(); 
      } else {
        const { accessToken, roles } = response?.data;
        setAuth({ username, password, roles, accessToken });
        setUsername('');
        setPassword('');
        navigate(from, { replace: true });
      }
    } catch (err) {
      if (!err?.response) {
        setErrMsg('No Server Response');
      } else if (err.response?.status === 409) {
        setErrMsg('Username Taken');
      } else if (err.response?.status === 400 || err.response?.status === 401) {
        setErrMsg('Invalid Username or Password');
      } else {
        setErrMsg(createAccount ? 'Registration Failed' : 'Login Failed');
      }
    }
  };

  return (
    <div>
      <Header title="Mon compte" />
      <DataInpute
        createAccount={createAccount}
        username={username}
        setUsername={setUsername}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        errors={errors}
      />
      {errMsg && <p className="text-red-500 text-center">{errMsg}</p>}
      <Button createAccount={createAccount} setCreateAccount={handleCreateAccount} handleSubmit={handleSubmit} />
    </div>
  );
}

export default MonCompte;
