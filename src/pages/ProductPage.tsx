import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { drinkApi } from "../api/drinkApi";
import { dishApi } from "../api/dishApi";
import { promotionApi } from "../api/promotionApi";
import { menuApi } from "../api/menuApi";
import "../styles/ProductPage.css";

interface ProductoBase {
  _id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  activo: boolean;
}

type Producto = ProductoBase;

const ProductPage: React.FC = () => {
  const { tipo, id } = useParams() as { tipo?: string; id?: string };
  const navigate = useNavigate();

  const [producto, setProducto] = useState<Producto | null>(null);
  const [loading, setLoading] = useState(true);
  const [cantidad, setCantidad] = useState(1);
  const [nota, setNota] = useState("");

  useEffect(() => {
    async function fetchProducto() {
      if (!tipo || !id) return;

      try {
        let data: Producto | null = null;

        switch (tipo) {
          case "promociones":
            data = await promotionApi.getById(id);
            break;
          case "menu":
            data = await menuApi.getById(id);
            break;
          case "carta":
          case "postres":
          case "extra":
            data = await dishApi.getById(id);
            break;
          case "bebidas":
            data = await drinkApi.getById(id);
            break;
          default:
            console.warn("Tipo desconocido:", tipo);
            break;
        }

        setProducto(data);
      } catch (error) {
        console.error("Error cargando producto:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducto();
  }, [tipo, id]);

  if (loading) return <Layout>Cargando...</Layout>;
  if (!producto) return <Layout>Producto no encontrado</Layout>;

  const handleOrdenar = () => {
    alert(
      `Has añadido al carrito: ${cantidad}x ${producto.nombre}\nNota: ${nota}`
    );
  };

  return (
    <Layout>
      <div className="product-page-container">
        <button className="product-page-back" onClick={() => navigate(-1)}>
          &larr; Volver
        </button>

        <div className="product-page-content">
          {/* Imagen */}
          <div className="product-page-img-container">
            <img
              src={
                producto.imagen?.startsWith("http")
                  ? producto.imagen
                  : `${import.meta.env.VITE_IMAGE_BASE_URL}${producto.imagen}`
              }
              alt={producto.nombre}
              className="product-page-img"
            />
          </div>

          {/* Info */}
          <div className="product-page-info">
            <h1 className="product-page-title">{producto.nombre}</h1>
            <p className="product-page-desc">{producto.descripcion}</p>

            <span className="product-page-precio">
              ${producto.precio.toFixed(2)}
            </span>

            <div className="product-page-controls">
              <label>Cantidad:</label>
              <div className="cantidad-selector">
                <button
                  onClick={() =>
                    setCantidad((prev) => (prev > 1 ? prev - 1 : 1))
                  }
                >
                  -
                </button>
                <span>{cantidad}</span>
                <button onClick={() => setCantidad((prev) => prev + 1)}>
                  +
                </button>
              </div>
            </div>

            <div className="product-page-nota">
              <label>Nota (ej: sin cebolla, extra salsa...)</label>
              <textarea
                value={nota}
                onChange={(e) => setNota(e.target.value)}
                placeholder="Escribe aquí tu observación"
              />
            </div>

            <button className="product-page-btn" onClick={handleOrdenar}>
              Añadir al carrito
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductPage;
