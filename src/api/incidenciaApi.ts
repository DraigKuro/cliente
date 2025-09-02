const API_BASE = import.meta.env.VITE_API_BASE_URL;

export interface CrearIncidenciaDto {
  nombre: string;
  email: string;
  telefono?: string;
  asunto: string;
  mensaje: string;
}

export const incidenciaApi = {
  create: async (data: CrearIncidenciaDto) => {
    const res = await fetch(`${API_BASE}/incidencias`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) throw new Error("Error al enviar la incidencia");

    return res.json() as Promise<{
      _id: string;
      nombre: string;
      email: string;
      telefono?: string;
      asunto: string;
      mensaje: string;
      createdAt: string;
    }>;
  },
};
