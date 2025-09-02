import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import type { Dish } from "../types/dish";
import { dishApi } from "../api/dishApi";

import "../styles/ProductCard.css";

function EntrantesPage() {
  const [entrantes, setEntrantes] = useState<Dish[]>([]);

  useEffect(() => {
    async function fetchEntrantes() {
      try {
        const data = await dishApi.getEntrantes();
        setEntrantes(data);
      } catch (error) {
        console.error("Error cargando entrantes:", error);
      }
    }
    fetchEntrantes();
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
          Entrantes
        </h2>
        <div
          style={{
            display: "flex",
            gap: 32,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {entrantes.map((item, index) => (
            <ProductCard
              key={`${item._id}-${index}`}
              id={item._id}
              tipo="extra"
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

export default EntrantesPage;
