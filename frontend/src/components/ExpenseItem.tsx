import type {Expense} from "../types/Expense";

interface ExpenseItemsProps {
    expense: Expense;
}

export function ExpenseItem({ expense }: ExpenseItemsProps) {
    return (
        <div>
            <div key={expense.id}>
                {expense.description && <p>{expense.description}</p>}
                <p>{expense.payer.name}</p>
                <p>{expense.amount.toFixed(2)}$</p>
                <p>{expense.date}</p>
                {expense.category && (
                    <p style={{ color: expense.category.color }}>{expense.category.name}</p>
                )}
                <p>-------------------------------</p>
            </div>
        </div>
    );
}
