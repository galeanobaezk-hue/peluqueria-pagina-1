export interface Service {
  id: string;
  name: string;
  category: "cabello" | "estilo" | "uñas" | "tratamientos";
  description: string;
  price: string;
  icon: string;
  popular?: boolean;
}

export interface Appointment {
  id: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  clientName: string;
  clientPhone: string;
  comments?: string;
  status: "confirmada" | "pendiente";
  createdAt: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  avatarUrl?: string;
  serviceReviewed?: string;
}
