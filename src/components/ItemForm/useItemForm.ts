import { useMemo, useState } from "react";
import { useAddItem } from "../../hooks/useItems";

export function useItemForm() {
  const [value, setValue] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState<string | null>(null);
  const addItemMutation = useAddItem();

  const isSubmitEnabled = useMemo(() => value.trim().length > 0, [value]);
  const isAdding = addItemMutation.isPending;

  const onSubmit = () => {
    const trimmed = value.trim();
    const qty = Number(amount) || 0;

    if (!trimmed) {
      setError("Name cannot be empty");
      return;
    }

    addItemMutation.mutate(
      { title: trimmed, amount: qty, bought: false },
      {
        onSuccess: () => {
          setValue("");
          setAmount("");
          setError(null);
        },
        onError: (e) => {
          const message = e instanceof Error ? e.message : "Failed to add item";
          setError(message);
        },
      }
    );
  };

  const onChangeTitle = (text: string) => {
    setValue(text);
    if (error) setError(null);
  };

  return {
    value,
    amount,
    onChangeTitle,
    onChangeAmount: setAmount,
    onSubmit,
    isSubmitEnabled,
    isAdding,
    error,
  } as const;
}
