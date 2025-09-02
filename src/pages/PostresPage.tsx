import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import type { Dish } from "../types/dish";
import { dishApi } from "../api/dishApi";

import "../styles/ProductCard.css";

function PostresPage() {
  const [postres, setPostres] = useState<Dish[]>([]);

  useEffect(() => {
    async function fetchPostres() {
      try {
        const data = await dishApi.getPostres();
        setPostres(data);
      } catch (error) {
        console.error("Error cargando postres:", error);
      }
    }
    fetchPostres();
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
          Postres
        </h2>
        <div
          style={{
            display: "flex",
            gap: 32,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {postres.map((item, index) => (
            <ProductCard
              key={`${item._id}-${index}`}
              id={item._id}
              tipo="postres"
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

export default PostresPage;
