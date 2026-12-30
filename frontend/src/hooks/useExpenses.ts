import { useEffect, useState } from "react";
import type { Expense, NewExpense } from "../types/Expense";

const host = import.meta.env.VITE_API_URL || 'http://localhost:3000';

interface ExpenseFilter {
    amount?: number;
    payerId?: number;
    categoryId?: number;
}
export function useExpenses() {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchExpenses();
    }, []);

    const fetchExpenses = async (filter?: ExpenseFilter) => {
    try {
        if (filter) {
            const queryParams = new URLSearchParams();
            if (filter.amount !== undefined) queryParams.append('amount', filter.amount.toString());
            if (filter.payerId !== undefined) queryParams.append('payerId', filter.payerId.toString());
            if (filter.categoryId !== undefined) queryParams.append('categoryId', filter.categoryId.toString());
            const res = await fetch(`${host}/api/expenses?${queryParams.toString()}`);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            setExpenses(await res.json());
        } else {
            const res = await fetch(`${host}/api/expenses`);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            setExpenses(await res.json());
        }
        setError(null);
    } catch (e) {
        console.error(e);
        setError("Impossible de charger les dépenses");
    } finally {
        setLoading(false);
    }
    };

    const addExpense = async (newExpense: NewExpense) => {
        try {
            const res = await fetch(`${host}/api/expenses`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newExpense),
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const response = await res.json();
            setExpenses(prevExpenses => [...prevExpenses, response as Expense]);
            setError(null);
        } catch (error) {
            console.error(error);
            setError("Impossible d'ajouter la dépense");
        } finally {
            setLoading(false); // Refresh the expenses list after adding a new expense
        }   
    }

    const resetExpenses = async () => {
        try {
            const res = await fetch(`${host}/api/expenses/reset`, {
                method: 'POST',
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            setExpenses(await res.json());
            setError(null);
        } catch (error) {
            console.error('Error resetting expenses:', error);
            setError("Impossible de réinitialiser les dépenses");
        } finally {
            setLoading(false); // Refresh the expenses list after resetting
        }
        
    }

    return { expenses, fetchExpenses,addExpense, resetExpenses, loading, error };
}