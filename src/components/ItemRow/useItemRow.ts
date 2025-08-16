import { useState } from "react";
import { useDeleteItem, useUpdateItem } from "../../hooks/useItems";
import type { Item } from "../../types/item";

export function useItemRow(item: Item) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(item.title);
  const [amount, setAmount] = useState(String(item.amount));

  const updateMutation = useUpdateItem();
  const deleteMutation = useDeleteItem();

  const startEditing = () => setIsEditing(true);

  const cancelEditing = () => {
    setIsEditing(false);
    setTitle(item.title);
    setAmount(String(item.amount));
  };

  const saveEdits = () => {
    const parsedAmount = Number(amount) || 0;

    updateMutation.mutate({
      id: item.id,
      input: { title, amount: parsedAmount },
    });

    setIsEditing(false);
  };

  const toggleBought = () => {
    updateMutation.mutate({ id: item.id, input: { bought: !item.bought } });
  };

  const deleteItem = () => {
    deleteMutation.mutate(item.id);
  };

  return {
    isEditing,
    title,
    amount,
    setTitle,
    setAmount,
    startEditing,
    cancelEditing,
    saveEdits,
    toggleBought,
    deleteItem,
  };
}
