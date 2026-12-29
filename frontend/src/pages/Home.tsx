import { ExpenseItem } from "../components/ExpenseItem";
import { ExpenseAdd } from "../components/ExpenseAdd";
import { useExpenses } from "../hooks/useExpenses";



export default function Home() {
    const expenses = useExpenses();

    if (expenses.loading) {
        return <div>Loading...</div>;
    }

    if (expenses.error) {
        return <div>Error: {expenses.error}</div>;
    }
    return (
        <div className="home">
            <h1>Gestion des dépenses</h1>
            <button onClick={expenses.resetExpenses}>Reset Expenses</button>
            <ExpenseAdd addExpense={expenses.addExpense} />
            {expenses.expenses.map((expense) => (
                <ExpenseItem key={expense.id} expense={expense} />
            ))}
        </div>
    );
}
