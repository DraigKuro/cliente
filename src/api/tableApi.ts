const API_BASE = import.meta.env.VITE_API_BASE_URL;

export const tableApi = {
    getByUid: async (uid: string) => {
        const res = await fetch(`${API_BASE}/tables/uid/${uid}`);
        if (!res.ok) throw new Error("Error al obtener la mesa");
        return res.json() as Promise<{ nombre: string }>;
    },
};
