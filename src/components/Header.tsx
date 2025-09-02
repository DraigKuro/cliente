import HamburgerMenu from './HamburgerMenu';
import CarritoPanel from './CarritoPanel';
import { useState } from 'react';

import '../styles/Header.css';

interface HeaderProps {
  mesa?: string;
  logoUrl?: string;
  nombreRestaurante?: string;
}

function Header({ mesa, logoUrl, nombreRestaurante }: HeaderProps) {
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const toggleDarkMode = () => {
    document.body.classList.toggle('dark-mode');
  };

  return (
    <div className="header-container">
      <div className="header-top-row">
        <div className="restaurant-box">
          {logoUrl && (
            <img src={logoUrl} alt="Logo" className="restaurant-logo" />
          )}
          {nombreRestaurante || 'Restaurante'}
        </div>
        <div className="mesa-box">Mesa #{mesa || '-'}</div>
      </div>
      <div className="header-bottom-row">
        <HamburgerMenu />
        <button
          className="darkmode-btn"
          onClick={toggleDarkMode}
          title="Alternar modo noche"
        >
          🌓
        </button>
        <button
          className="cart-btn cart-btn-large"
          title="Ver carrito"
          aria-label="Ver carrito"
          onClick={() => setCarritoAbierto(true)}
        >
          <svg className="cart-icon cart-icon-large" viewBox="0 0 32 32" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="28" r="2.5" fill="#444"/>
            <circle cx="24" cy="28" r="2.5" fill="#444"/>
            <path d="M4 6h2l2.5 14a2.5 2.5 0 0 0 2.5 2h10a2.5 2.5 0 0 0 2.5-2l2.5-12H7" stroke="#444" strokeWidth="2.2" strokeLinejoin="round" fill="none"/>
          </svg>
        </button>
        <CarritoPanel open={carritoAbierto} onClose={() => setCarritoAbierto(false)} />
      </div>
    </div>
  );
}

export default Header;
