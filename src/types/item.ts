export interface Item {
  id: number;
  title: string;
  amount: number;
  bought: boolean;
}

export type NewItem = Omit<Item, "id">;

export type UpdateItemInput = Partial<Omit<Item, "id">>;
