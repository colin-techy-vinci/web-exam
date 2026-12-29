import type { Expense } from "../types/Expense";

interface ExpenseAddProps {
    addExpense: (expense: Expense) => void;
}
export function ExpenseAdd({ addExpense }: ExpenseAddProps) {
    const handleAddClick = () => {
        const newExpense: Expense = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            description: `New expense ${Date.now()}`,
            payer: Math.random() < 0.5 ? "Alice" : "Bob",
            amount: parseFloat((Math.random() * 100).toFixed(2))
        };
        addExpense(newExpense);
    };
    return (
        <div>
            <button onClick={handleAddClick}>Add Expense</button>
        </div>
    );
}