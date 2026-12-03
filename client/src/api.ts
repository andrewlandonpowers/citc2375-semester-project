import type { Game } from "./types";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

export async function loadItems(): Promise<Game[]> {
  const response = await fetch(`${API_URL}/api/items`);
  if (!response.ok) {
    throw new Error(`Unable to load data: ${response.status}`);
  }
  return response.json() as Promise<Game[]>;
}