import React from 'react';

import '../styles/CarritoPanel.css';

interface CarritoPanelProps {
  open: boolean;
  onClose: () => void;
  children?: React.ReactNode;
}

const CarritoPanel: React.FC<CarritoPanelProps> = ({ open, onClose, children }) => {
  if (!open) return null;
  return (
    <div className="carrito-panel-overlay">
      <div className="carrito-panel">
        <button className="carrito-panel-close" onClick={onClose} aria-label="Cerrar carrito">&times;</button>
        <h2>Carrito</h2>
        <div className="carrito-panel-content">
          {children || <p>No hay productos en el carrito.</p>}
        </div>
      </div>
    </div>
  );
};

export default CarritoPanel;
