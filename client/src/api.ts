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

// Ai did indeed help with this.
export async function createItem(item: Omit<Game, "id">): Promise<Game> {
  const response = await fetch(`${API_URL}/api/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item),
  });
  if (!response.ok) {
    throw new Error(`Unable to create item: ${response.status}`);
  }
  return response.json() as Promise<Game>;
}