import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import type { Promotion } from "../types/promotion";
import { promotionApi } from "../api/promotionApi";

import "../styles/ProductCard.css";

function PromocionesPage() {
  const [promociones, setPromociones] = useState<Promotion[]>([]);

  useEffect(() => {
    async function fetchPromociones() {
      try {
        const data = await promotionApi.getAll();
        setPromociones(data);
      } catch (error) {
        console.error("Error cargando promociones:", error);
      }
    }
    fetchPromociones();
  }, []);

  return (
    <Layout>
      <div style={{ marginBottom: 40 }}>
        <h2
          style={{
            margin: "32px 0 16px 0",
            color: "#333",
            fontWeight: 700,
          }}
        >
          Promociones
        </h2>
        <div
          style={{
            display: "flex",
            gap: 32,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {promociones.map((promo, index) => (
            <ProductCard
              key={`${promo._id}-${index}`}
              id={promo._id}
              tipo="promociones"
              imagen={promo.imagen || ""}
              descripcion={promo.descripcion || promo.nombre}
              precio={`$${promo.precio.toFixed(2)}`}
            />
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default PromocionesPage;
