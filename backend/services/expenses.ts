
import type { Expense, NewExpense } from "../types/Expenses.ts";
import { db } from "../src/prisma/db.ts";

const initialExpenses: Omit<Expense, "id">[] = [
    {"date": "2025-01-16", "description": "Example expense #1 from Alice", "payer": "Alice", "amount": 25.5 },
  { "date": "2025-01-15", "description": "Example expense #2 from Bob", "payer": "Bob", "amount": 35 },
  {"date": "2025-01-15", "description": "Example expense #3 from Alice", "payer": "Alice", "amount": 2 }
]

export async function getAllExpenses(): Promise<Expense[]> {
    const expenses = await db.orm.public.Expense.all();
    const ret = expenses.map(expense => ({
        id: expense.id,
        date: expense.date,
        description: expense.description,
        payer: expense.payer,
        amount: expense.amount
    }));
    return ret;
}

export async function addExpense(newExpense: NewExpense): Promise<Expense> {

    const expenses = await db.orm.public.Expense.create({
        date: newExpense.date,
        description: newExpense.description || null,
        payer: newExpense.payer,
        amount: newExpense.amount
    });
    return expenses as Expense;
}

export async function resetExpenses(): Promise<Expense[]> {
    await db.orm.public.Expense.where((e) => e.id.gt(0)).deleteAll();
    await db.orm.public.Expense.createAll(initialExpenses);
    return getAllExpenses();
}