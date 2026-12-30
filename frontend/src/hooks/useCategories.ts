import { useEffect, useState } from "react";
import type { Category } from "../types/Categories";

const host = import.meta.env.VITE_API_URL || 'http://localhost:3000';



export function useCategories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    const fetchCategories = async () => {
        try {
            const response = await fetch(`${host}/api/categories`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data: Category[] = await response.json();
            console.log("Fetched categories:", data);
            setCategories(data);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchCategories();
    }, []);

    return { categories, loading, error };
}