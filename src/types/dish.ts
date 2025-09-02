export interface Dish {
  _id: string;
  nombre: string;
  categoria: "Principal" | "Entrante" | "Postre" | string;
  descripcion: string;
  precio: number;
  imagen: string;
  activo: boolean;
}
