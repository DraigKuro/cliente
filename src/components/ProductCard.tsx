import { useTableContext } from '../context/TableContext';
import { useNavigate } from 'react-router-dom';
import '../styles/ProductCard.css';

interface ProductCardProps {
  imagen: string;
  descripcion: string;
  precio: string;
  id: string | number;
  tipo: string;
}

function ProductCard({ imagen, descripcion, precio, id, tipo }: ProductCardProps) {
  const navigate = useNavigate();
  const { uid } = useTableContext();

  const handleOrdenar = () => {
    if (!uid) return;
    navigate(`/mesa/${uid}/producto/${tipo}/${id}`);
  };

  return (
    <div className="product-card">
      <img src={imagen} alt={descripcion} className="product-card-img" />
      <div className="product-card-body">
        <div className="product-card-desc">{descripcion}</div>
        <div className="product-card-footer">
          <span className="product-card-precio">{precio}</span>
          <button className="product-card-btn" onClick={handleOrdenar}>
            Ordenar
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
