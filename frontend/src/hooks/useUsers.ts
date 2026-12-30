import { useEffect, useState } from "react";
import type { User } from "../types/User";

const host = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
      try {
        const response = await fetch(`${host}/api/users`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: User[] = await response.json();
        console.log("Fetched users:", data);
        setUsers(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchUsers();
    console.log("Fetched users:", users);
  }, []);

  return { users, loading, error };
}