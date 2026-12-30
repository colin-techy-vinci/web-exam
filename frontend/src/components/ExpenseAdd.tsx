import type {NewExpense } from "../types/Expense";

interface ExpenseAddProps {
    addExpense: (expense: NewExpense) => void;
}
export function ExpenseAdd({ addExpense }: ExpenseAddProps) {
    const handleAddClick = () => {
        const newExpense: NewExpense = {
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