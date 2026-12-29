import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 5000,
});

export interface Health {
  status: string;
  database: string;
}

export async function getHealth(): Promise<Health> {
  const { data } = await api.get<Health>("/api/health");
  return data;
}