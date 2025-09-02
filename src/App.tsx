import { BrowserRouter, Routes, Route, Navigate, Outlet, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { TableProvider, useTableContext } from './context/TableContext';
import { restaurantApi } from './api/restaurantApi';

import HomePage from './pages/HomePage';
import PromocionesPage from './pages/PromocionesPage';
import MenuPage from './pages/MenuPage';
import CartaPage from './pages/CartaPage';
import BebidasPage from './pages/BebidasPage';
import PostresPage from './pages/PostresPage';
import ExtrasPage from './pages/ExtrasPage';
import AvisoLegalPage from './pages/legales/AvisoLegalPage';
import PrivacidadPage from './pages/legales/PrivacidadPage';
import CookiesPage from './pages/legales/CookiesPage';
import CondicionesPage from './pages/legales/CondicionesPage';
import ContactoIncidenciasPage from './pages/info/ContactoIncidenciasPage';
import ProductPage from './pages/ProductPage';

import './styles/App.css';

function MesaWrapper() {
  const { uid } = useParams<{ uid: string }>();
  const { fetchTable } = useTableContext();

  useEffect(() => {
    if (uid) fetchTable(uid);
  }, [uid]);

  if (!uid) return <Navigate to="/" />;

  return <Outlet />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/mesa/:uid" element={<MesaWrapper />}>
        <Route path="" element={<HomePage />} />
        <Route path="promociones" element={<PromocionesPage />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="carta" element={<CartaPage />} />
        <Route path="bebidas" element={<BebidasPage />} />
        <Route path="postres" element={<PostresPage />} />
        <Route path="extras" element={<ExtrasPage />} />
        <Route path="legales/aviso-legal" element={<AvisoLegalPage />} />
        <Route path="legales/privacidad" element={<PrivacidadPage />} />
        <Route path="legales/cookies" element={<CookiesPage />} />
        <Route path="legales/condiciones" element={<CondicionesPage />} />
        <Route path="info/contacto-incidencias" element={<ContactoIncidenciasPage />} />
        <Route path="producto/:tipo/:id" element={<ProductPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

function App() {
  const [nombreRestaurante, setNombreRestaurante] = useState("Restaurante");
  const [logoRestaurante, setLogoRestaurante] = useState("/vite.svg");

  useEffect(() => {
    restaurantApi.getRestaurant()
      .then(data => {
        setNombreRestaurante(data.name || "Restaurante");
        setLogoRestaurante(data.logoUrl || "/vite.svg");
      })
      .catch(err => console.error("Error al cargar restaurante:", err));
  }, []);

  useEffect(() => {
    document.title = nombreRestaurante;
    const favicon = document.getElementById('favicon');
    if (favicon) {
      favicon.setAttribute('href', logoRestaurante);
    }
  }, [nombreRestaurante, logoRestaurante]);

  return (
    <TableProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </TableProvider>
  );
}

export default App;
