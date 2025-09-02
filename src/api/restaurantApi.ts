const API_BASE = import.meta.env.VITE_API_BASE_URL;
const IMAGE_BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;

export const restaurantApi = {
  getRestaurant: async () => {
    const res = await fetch(`${API_BASE}/restaurant`);
    if (!res.ok) throw new Error("Error al obtener datos del restaurante");

    const data = await res.json() as {
      _id: string;
      name: string;
      email: string;
      phone: string;
      address: string;
      mapUrl: string;
      reference: string;
      logoUrl?: string;
      openingHours?: { open: string; close: string };
      socialLinks?: Record<string, { enabled: boolean; url: string }>;
      cif?: string;
    };

    return {
      ...data,
      logoUrl: data.logoUrl
        ? data.logoUrl.startsWith("http")
          ? data.logoUrl
          : `${IMAGE_BASE_URL}${data.logoUrl}`
        : undefined
    };
  }
};
