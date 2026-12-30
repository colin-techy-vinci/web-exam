export interface Expense {
  id: number;
  date: string;
  description: string | null;
  payer: { id: number; name: string };
  amount: number;
}

export interface NewExpense {
  date: string;
  description: string | null;
  payerId: number;
  amount: number;
}