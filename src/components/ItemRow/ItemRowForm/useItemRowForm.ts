import { useState } from "react";
import { useUpdateItem } from "../../../hooks/useItems";
import type { Item } from "../../../types/item";

export function useItemRowForm(item: Item, onSaved: () => void) {
  const [title, setTitle] = useState(item.title);
  const [amount, setAmount] = useState(String(item.amount));
  const [error, setError] = useState<string | null>(null);

  const updateMutation = useUpdateItem();
  const isSaving = updateMutation.isPending;

  const onChangeTitle = (text: string) => {
    setTitle(text);
    if (error) setError(null);
  };

  const onChangeAmount = (text: string) => {
    setAmount(text);
    if (error) setError(null);
  };

  const saveEdits = () => {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError("Name cannot be empty");
      return;
    }

    const parsedAmount = Number(amount) || 0;

    updateMutation.mutate(
      { id: item.id, input: { title: trimmedTitle, amount: parsedAmount } },
      {
        onSuccess: () => {
          setError(null);
          onSaved();
        },
        onError: (e) => {
          const message =
            e instanceof Error ? e.message : "Failed to save item";
          setError(message);
        },
      }
    );
  };

  return {
    title,
    amount,
    onChangeTitle,
    onChangeAmount,
    saveEdits,
    isSaving,
    error,
  };
}
