import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import type { Dish } from "../types/dish";
import { dishApi } from "../api/dishApi";

import "../styles/ProductCard.css";

function CartaPage() {
  const [principales, setPrincipales] = useState<Dish[]>([]);

  useEffect(() => {
    async function fetchPrincipales() {
      try {
        const data = await dishApi.getPrincipales();
        setPrincipales(data);
      } catch (error) {
        console.error("Error cargando principales:", error);
      }
    }
    fetchPrincipales();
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
          Principales
        </h2>
        <div
          style={{
            display: "flex",
            gap: 32,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {principales.map((item, index) => (
            <ProductCard
              key={`${item._id}-${index}`}
              id={item._id}
              tipo="carta"
              imagen={item.imagen}
              descripcion={item.descripcion || item.nombre}
              precio={`$${item.precio.toFixed(2)}`}
            />
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default CartaPage;
