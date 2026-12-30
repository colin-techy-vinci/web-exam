
import type { Expense, NewExpense } from "../types/Expenses.ts";
import { db } from "../src/prisma/db.ts";

const initialExpenses: Omit<Expense, "id">[] = [
    {"date": "2025-01-16", "description": "Example expense #1 from Alice", "payerId": 1, "amount": 25.5 },
  { "date": "2025-01-15", "description": "Example expense #2 from Bob", "payerId": 2, "amount": 35 },
  {"date": "2025-01-15", "description": "Example expense #3 from Alice", "payerId": 1, "amount": 2 }
]

interface ExpenseFilter {
    amount?: number;
    payerId?: number;
}

export async function getAllExpenses(filter: ExpenseFilter = {}): Promise<Expense[]> {
    let query = db.orm.public.Expense
    .include("payer", (u) => u.select("id", "name"));

    const { amount, payerId } = filter;
    if (amount !== undefined) query = query.where((e) => e.amount.gte(amount));
    if (payerId !== undefined) query = query.where((e) => e.payerId.eq(payerId));

    return query.all();

}

export async function addExpense(newExpense: NewExpense) {

    const expenses = await db.orm.public.Expense.create({
        date: newExpense.date,
        description: newExpense.description || null,
        payerId: newExpense.payerId,
        amount: newExpense.amount
    });
    
    return db.orm.public.Expense
    .include("payer", (u) => u.select("id", "name")).where((e) => e.id.eq(expenses.id)).first();
}

export async function resetExpenses(): Promise<Expense[]> {
    await db.orm.public.Expense.where((e) => e.id.gt(0)).deleteAll();
    await db.orm.public.Expense.createAll(initialExpenses);
    return getAllExpenses({});
}