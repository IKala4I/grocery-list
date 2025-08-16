import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createItem, deleteItem, getItems, updateItem } from "../api/items";
import type { Item, NewItem, UpdateItemInput } from "../types/item";

const ITEMS_QUERY_KEY = ["items"];

export function useItems() {
  return useQuery<Item[]>({
    queryKey: ITEMS_QUERY_KEY,
    queryFn: getItems,
  });
}

export function useAddItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: NewItem) => createItem(input),
    onSuccess: (createdItem) => {
      const previousItems =
        queryClient.getQueryData<Item[] | undefined>(ITEMS_QUERY_KEY) || [];
      const nextItems = [...previousItems, createdItem];
      queryClient.setQueryData(ITEMS_QUERY_KEY, nextItems);
    },
  });
}

export function useUpdateItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: number; input: UpdateItemInput }) =>
      updateItem(id, input),
    onSuccess: (updatedItem) => {
      const previousItems =
        queryClient.getQueryData<Item[] | undefined>(ITEMS_QUERY_KEY) || [];
      const nextItems = previousItems.map((item) =>
        item.id === updatedItem.id ? updatedItem : item
      );
      queryClient.setQueryData(ITEMS_QUERY_KEY, nextItems);
    },
  });
}

export function useDeleteItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteItem(id),
    onSuccess: (_data, id) => {
      const previousItems =
        queryClient.getQueryData<Item[] | undefined>(ITEMS_QUERY_KEY) || [];
      const nextItems = previousItems.filter((item) => item.id !== id);
      queryClient.setQueryData(ITEMS_QUERY_KEY, nextItems);
    },
  });
}
