import type { ReactNode } from "react";

// Forma completa de una tarjeta (reutilizada del proyecto POO anterior).
// Por ahora se usa con datos ficticios; en el siguiente sprint vendrá del
// servidor a través de la API.
export interface CardData {
  _id: string;
  name: string;
  link: string;
  owner: string;
  createdAt: string;
  isLiked: boolean;
}

// Configuración que recibe el componente Popup para saber qué título y
// qué contenido (children) debe mostrar cuando está abierto.
export type PopupConfig = {
  title?: string;
  children: ReactNode;
};
