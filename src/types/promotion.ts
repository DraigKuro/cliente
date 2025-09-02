export interface Promotion {
  _id: string;
  nombre: string;
  descripcion: string;
  entrante?: string;
  principal?: string;
  bebida?: string;
  postre?: string;
  precio: number;
  cantidad: number;
  activo: boolean;
  imagen: string;
}
