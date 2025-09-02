import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import type { Menu } from "../types/menu"; // tu type para menú
import { menuApi } from "../api/menuApi"; // tu API de menú

import "../styles/ProductCard.css";

function MenuPage() {
  const [menu, setMenu] = useState<Menu[]>([]);

  useEffect(() => {
    async function fetchMenu() {
      try {
        const data = await menuApi.getAll(); // Llamada a tu API de menú
        setMenu(data);
      } catch (error) {
        console.error("Error cargando menú:", error);
      }
    }
    fetchMenu();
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
          Menú
        </h2>
        <div
          style={{
            display: "flex",
            gap: 32,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {menu.map((item, index) => (
            <ProductCard
              key={`${item._id}-${index}`}
              id={item._id}
              tipo="menu"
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

export default MenuPage;
