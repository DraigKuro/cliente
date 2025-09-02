export interface Menu {
  _id: string;
  nombre: string;
  descripcion: string;
  entrante?: string;
  principal?: string;
  bebida?: string;
  postre?: string;
  precio: number;
  activo: boolean;
  imagen: string;
}
