import type { Drink } from "../types/drink";

const API_BASE = import.meta.env.VITE_API_BASE_URL;
const IMAGE_BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;

export const drinkApi = {
    getAll: async (): Promise<Drink[]> => {
        const res = await fetch(`${API_BASE}/drinks`);
        if (!res.ok) throw new Error("Error al obtener bebidas");

        const data = await res.json();

        return data.map((d: any) => ({
            _id: d._id,
            nombre: d.nombre,
            tipo: d.tipo,
            descripcion: d.descripcion,
            precio: d.precio,
            imagen: d.imagen ? `${IMAGE_BASE_URL}${d.imagen}` : "",
            activo: d.activo,
            createdAt: d.createdAt.$date,
            updatedAt: d.updatedAt.$date,
        }));
    },

    getById: async (id: string): Promise<Drink> => {
        const res = await fetch(`${API_BASE}/drinks/${id}`);
        if (!res.ok) throw new Error("Error al obtener la bebida");

        const d = await res.json();

        return {
            _id: d._id,
            nombre: d.nombre,
            tipo: d.tipo,
            descripcion: d.descripcion,
            precio: d.precio,
            imagen: d.imagen ? `${IMAGE_BASE_URL}${d.imagen}` : "",
            activo: d.activo,
            createdAt: d.createdAt.$date,
            updatedAt: d.updatedAt.$date,
        };
    },
};
