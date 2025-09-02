import type { Promotion } from "../types/promotion";

const API_BASE = import.meta.env.VITE_API_BASE_URL;
const IMAGE_BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;

export const promotionApi = {
    getAll: async (): Promise<Promotion[]> => {
        const res = await fetch(`${API_BASE}/promotions`);
        if (!res.ok) throw new Error("Error al obtener promociones");

        const data = await res.json() as any[];

        return data.map((p: any) => ({
            _id: p._id,
            nombre: p.nombre,
            descripcion: p.descripcion,
            entrante: p.entrante,
            principal: p.principal,
            bebida: p.bebida,
            postre: p.postre,
            precio: Number(p.precio),
            cantidad: Number(p.cantidad),
            activo: p.activo,
            imagen: p.imagen ? (p.imagen.startsWith("http") ? p.imagen : `${IMAGE_BASE_URL}${p.imagen}`) : undefined,
        }));
    },

    getById: async (id: string): Promise<Promotion> => {
        const res = await fetch(`${API_BASE}/promotions/${id}`);
        if (!res.ok) throw new Error("Error al obtener la promoción");

        const p = await res.json();

        return {
            _id: p._id,
            nombre: p.nombre,
            descripcion: p.descripcion,
            entrante: p.entrante,
            principal: p.principal,
            bebida: p.bebida,
            postre: p.postre,
            precio: Number(p.precio),
            cantidad: Number(p.cantidad),
            activo: p.activo,
            imagen: p.imagen ? (p.imagen.startsWith("http") ? p.imagen : `${IMAGE_BASE_URL}${p.imagen}`) : undefined,
        };
    },
};
