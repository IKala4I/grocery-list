import { useMemo } from "react";
import { useItems } from "../../hooks/useItems";
import type { Item } from "../../types/item";

type Section = { title: string; data: Item[] };

export function useListScreen() {
  const { data, isLoading, error, refetch } = useItems();

  const items = data ?? [];

  const sections: Section[] = useMemo(() => {
    const toBuy = items.filter((i) => !i.bought);
    const bought = items.filter((i) => i.bought);

    return [
      { title: "To buy", data: toBuy },
      { title: "Bought", data: bought },
    ].filter((section) => section.data.length);
  }, [items]);

  return {
    isLoading,
    error,
    refetch,
    sections,
  } as const;
}
