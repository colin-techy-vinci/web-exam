import type {Expense} from "../types/Expense";

interface ExpenseItemsProps {
    expense: Expense;
}

export function ExpenseItem({ expense }: ExpenseItemsProps) {
    return (
        <div>
            <div key={expense.id}>
                <p>{expense.description}</p>
                <p>{expense.payer}</p>
                <p>{expense.amount.toFixed(2)}$</p>
            </div>
        </div>
    );
}
