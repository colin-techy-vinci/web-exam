import { ExpenseItem } from "../components/ExpenseItem";
import { ExpenseAdd } from "../components/ExpenseAdd";
import { useExpenses } from "../hooks/useExpenses";
import { useUsers } from "../hooks/useUsers";
import { ExpenseSearch } from "../components/ExpenseSearch";
import { useCategories } from "../hooks/useCategories";



export default function Home() {
    const expenses = useExpenses();
    const categories = useCategories();

    const users = useUsers();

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
            <ExpenseAdd addExpense={expenses.addExpense} users={users.users} categories={categories.categories} />
            <ExpenseSearch users={users.users} fetchExpenses={expenses.fetchExpenses} category={categories.categories} />
            {expenses.expenses.map((expense) => (
                <ExpenseItem key={expense.id} expense={expense} />
            ))}
        </div>
    );
}
