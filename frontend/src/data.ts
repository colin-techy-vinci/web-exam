import type { Expense } from "./types/Expense";

export const expensesData: Expense[] = [
    {
        id: "1",
        date: "2023-01-01",
        description: "Groceries",
        payer: "Alice",
        amount: 50.0,
    },
    {
        id: "2",
        date: "2023-01-02",
        description: "Restaurant",
        payer: "Bob",
        amount: 30.0,
    },
    {
        id: "3",
        date: "2023-01-03",
        description: "Gas",
        payer: "Charlie",
        amount: 40.0,
    },
];