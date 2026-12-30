export interface Expense {
  id: number;
  date: string;
  description: string | null;
  payerId: number;
  amount: number;
}

export interface NewExpense {
  date: string;
  description?: string | null;
  payerId: number;
  amount: number;
  categoryId: number;
}