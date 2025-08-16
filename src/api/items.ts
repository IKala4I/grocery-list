import { apiFetch } from "./client";
import type { Item, NewItem, UpdateItemInput } from "../types/item";

const ITEMS_ENDPOINT = "/items";

export async function getItems(): Promise<Item[]> {
  return await apiFetch<Item[]>(`${ITEMS_ENDPOINT}`);
}

export async function createItem(input: NewItem): Promise<Item> {
  return await apiFetch<Item>(`${ITEMS_ENDPOINT}`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function updateItem(
  id: number,
  input: UpdateItemInput
): Promise<Item> {
  return await apiFetch<Item>(`${ITEMS_ENDPOINT}/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export async function deleteItem(id: number): Promise<void> {
  await apiFetch<void>(`${ITEMS_ENDPOINT}/${id}`, { method: "DELETE" });
}
