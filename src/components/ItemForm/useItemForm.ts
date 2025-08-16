import { useMemo, useState } from "react";
import { useAddItem } from "../../hooks/useItems";

export function useItemForm() {
  const [value, setValue] = useState("");
  const [amount, setAmount] = useState("");
  const addItemMutation = useAddItem();

  const isSubmitEnabled = useMemo(() => value.trim().length > 0, [value]);
  const isAdding = addItemMutation.isPending;

  const onSubmit = () => {
    const trimmed = value.trim();
    const qty = Number(amount) || 0;

    if (!trimmed) return;

    addItemMutation.mutate(
      { title: trimmed, amount: qty, bought: false },
      {
        onSuccess: () => {
          setValue("");
          setAmount("");
        },
      }
    );
  };

  return {
    value,
    amount,
    onChangeTitle: setValue,
    onChangeAmount: setAmount,
    onSubmit,
    isSubmitEnabled,
    isAdding,
  } as const;
}
