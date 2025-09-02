import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import type { Drink } from "../types/drink";
import { drinkApi } from "../api/drinkApi";

import "../styles/ProductCard.css";

function BebidasPage() {
	const [drinks, setDrinks] = useState<Drink[]>([]);

	useEffect(() => {
		async function fetchDrinks() {
			try {
				const data = await drinkApi.getAll();
				setDrinks(data);
			} catch (error) {
				console.error("Error cargando bebidas:", error);
			}
		}
		fetchDrinks();
	}, []);

	const grouped = drinks.reduce<Record<string, Drink[]>>((acc, drink) => {
		acc[drink.tipo] = acc[drink.tipo] || [];
		acc[drink.tipo].push(drink);
		return acc;
	}, {});

	return (
		<Layout>
			{Object.entries(grouped).map(([categoria, productos]) => (
				<div key={categoria} style={{ marginBottom: 40 }}>
					<h2
						style={{
							margin: "32px 0 16px 0",
							color: "#333",
							fontWeight: 700,
						}}
					>
						{categoria}
					</h2>
					<div
						style={{
							display: "flex",
							gap: 32,
							flexWrap: "wrap",
							justifyContent: "center",
						}}
					>
						{productos.map((item, index) => (
							
							<ProductCard
								key={`${item._id}-${index}`}
								id={item._id}
								tipo="bebidas"
								imagen={item.imagen}
								descripcion={item.descripcion || item.nombre}
								precio={`$${item.precio.toFixed(2)}`}
							/>
						))}
					</div>
				</div>
			))}
		</Layout>
	);
}

export default BebidasPage;
