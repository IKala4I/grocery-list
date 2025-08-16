import { useState } from "react";
import { useDeleteItem, useUpdateItem } from "../../hooks/useItems";
import type { Item } from "../../types/item";

export function useItemRow(item: Item) {
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateMutation = useUpdateItem();
  const deleteMutation = useDeleteItem();

  const startEditing = () => setIsEditing(true);

  const cancelEditing = () => {
    setIsEditing(false);
    setError(null);
  };

  const saveSuccess = () => setIsEditing(false);

  const toggleBought = () => {
    updateMutation.mutate(
      { id: item.id, input: { bought: !item.bought } },
      {
        onError: (e) => {
          const message =
            e instanceof Error ? e.message : "Failed to update item";
          setError(message);
        },
      }
    );
  };

  const deleteItem = () => {
    deleteMutation.mutate(item.id, {
      onError: (e) => {
        const message =
          e instanceof Error ? e.message : "Failed to delete item";
        setError(message);
      },
    });
  };

  return {
    isEditing,
    startEditing,
    cancelEditing,
    saveSuccess,
    toggleBought,
    deleteItem,
    error,
  };
}
