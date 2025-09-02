import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTableContext } from '../context/TableContext';
import '../styles/HamburgerMenu.css';

export default function HamburgerMenu() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { uid } = useTableContext();

  const menuItems = [
    { label: 'Inicio', path: '' },
    { label: 'Promociones', path: 'promociones' },
    { label: 'Menú', path: 'menu' },
    { label: 'Carta', path: 'carta' },
    { label: 'Bebidas', path: 'bebidas' },
    { label: 'Postres', path: 'postres' },
    { label: 'Extras', path: 'extras' },
  ];

  const handleNavigate = (path: string) => {
    setOpen(false);
    navigate(`/mesa/${uid}/${path}`);
  };

  return (
    <div className="hamburger-menu-container">
      <button
        className={open ? 'hamburger-btn open' : 'hamburger-btn'}
        aria-label="Abrir menú"
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
      {open && (
        <div className="hamburger-dropdown">
          {menuItems.map((item) => (
            <button
              key={item.path}
              className="hamburger-link"
              onClick={() => handleNavigate(item.path)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
