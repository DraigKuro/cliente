import type { Dish } from "../types/dish";

const API_BASE = import.meta.env.VITE_API_BASE_URL;
const IMAGE_BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;

export const dishApi = {
    getAll: async (): Promise<Dish[]> => {
        const res = await fetch(`${API_BASE}/dishes`);
        if (!res.ok) throw new Error("Error al obtener platos");

        const data = await res.json();

        return data.map((d: any) => ({
            _id: d._id,
            nombre: d.nombre,
            categoria: d.categoria,
            descripcion: d.descripcion,
            precio: d.precio,
            imagen: d.imagen ? `${IMAGE_BASE_URL}${d.imagen}` : null,
            activo: d.activo,
        }));
    },

    getById: async (id: string): Promise<Dish> => {
        const res = await fetch(`${API_BASE}/dishes/${id}`);
        if (!res.ok) throw new Error("Error al obtener el plato");

        const d = await res.json();

        return {
            _id: d._id,
            nombre: d.nombre,
            categoria: d.categoria,
            descripcion: d.descripcion,
            precio: d.precio,
            imagen: d.imagen ? `${IMAGE_BASE_URL}${d.imagen}` : "",
            activo: d.activo,
        };
    },

    getPrincipales: async (): Promise<Dish[]> => {
        const res = await fetch(`${API_BASE}/dishes/principales`);
        if (!res.ok) throw new Error("Error al obtener principales");

        const data = await res.json();

        return data.map((d: any) => ({
            _id: d._id,
            nombre: d.nombre,
            categoria: d.categoria,
            descripcion: d.descripcion,
            precio: d.precio,
            imagen: d.imagen ? `${IMAGE_BASE_URL}${d.imagen}` : null,
            activo: d.activo,
        }));
    },

    getEntrantes: async (): Promise<Dish[]> => {
        const res = await fetch(`${API_BASE}/dishes/entrantes`);
        if (!res.ok) throw new Error("Error al obtener entrantes");

        const data = await res.json();

        return data.map((d: any) => ({
            _id: d._id,
            nombre: d.nombre,
            categoria: d.categoria,
            descripcion: d.descripcion,
            precio: d.precio,
            imagen: d.imagen ? `${IMAGE_BASE_URL}${d.imagen}` : null,
            activo: d.activo,
        }));
    },

    getPostres: async (): Promise<Dish[]> => {
        const res = await fetch(`${API_BASE}/dishes/postres`);
        if (!res.ok) throw new Error("Error al obtener postres");

        const data = await res.json();

        return data.map((d: any) => ({
            _id: d._id,
            nombre: d.nombre,
            categoria: d.categoria,
            descripcion: d.descripcion,
            precio: d.precio,
            imagen: d.imagen ? `${IMAGE_BASE_URL}${d.imagen}` : null,
            activo: d.activo,
        }));
    },
};
