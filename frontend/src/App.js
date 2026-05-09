import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './pages/Layout';
import Accueil from './pages/Accueil';
import Lamarque from './pages/Lamarque';
import Contact from './pages/Contact';
import NosRealisations from './pages/NosRealisations';
import NosRealisationsDetails from './pages/NosRealisationsDetails';
import Missing from './pages/Missing';
import ProduitsCategorie from './pages/ProduitsCategorie';
import Produits from './pages/Produits';
import ProduitsDetails from './pages/ProduitsDetails';
import Panier from './pages/Panier';
import { PanierProvider } from './Context/PanierData';
import Commander from './pages/Commander';
import MonCompte from './pages/MonCompte';
import DashbordLayout from './pages/DashbordLayout';
import MainDash from './component/DashBord/MainDash/MainDash';
import Products from './component/DashBord/Products';
import Orders from './component/DashBord/Orders.js';
import Users from  './component/DashBord/Users.js'
import RequireAuth from './component/RequireAuth.js';
function App() {
  const ROLES = {
    'User': 2001,
    'Admin': 5150
  }
  return (
    <PanierProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Accueil />} />
          <Route path="lamarque" element={<Lamarque />} />
          <Route path="contact" element={<Contact />} />
          <Route path="nosrealisations" element={<NosRealisations />} />
          <Route path="nosrealisations/:id" element={<NosRealisationsDetails />} />
          <Route path="produits" element={<ProduitsCategorie />} />
          <Route path="categorie-produit/:title" element={<Produits />} />
          <Route path="produits/:title" element={<ProduitsDetails />} />
          <Route path="panier" element={<Panier />} />
          <Route path='commander' element={<Commander/>}/>
          <Route path='mon-Compte' element={<MonCompte/>}/>
          <Route path="*" element={<Missing />} />
        </Route>
        <Route element={<RequireAuth allowedRoles={[ROLES.Admin]} />}>
          <Route path="dashbord" element={<DashbordLayout />}>
            <Route index path="Dashboard" element={<MainDash />} />
            <Route path='Products' element={<Products />} />
            <Route path='Orders' element={<Orders />} />
            <Route path='Users' element={<Orders />} />
          </Route>
        </Route>
      </Routes>
    </PanierProvider>
  );
}

export default App;
