import { useForm } from "react-hook-form";
import * as  z  from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { User } from "../types/User";

interface ExpenseSearchProps {
    users: User[];
    fetchExpenses: (filter?: { amount?: number; payerId?: number }) => void;
}

const expenseSchema = z.object({
    amount: z.number().optional(),
    payerId: z.number().optional(),
});

const toOptionalNumber = (value: string) =>
  value === "" ? undefined : Number(value);

export function ExpenseSearch({ users, fetchExpenses }: ExpenseSearchProps) {
    const {
        register,
        handleSubmit,
        formState: { errors },
        } = useForm({
            resolver: zodResolver(expenseSchema),
        });

    const onSubmit = (data: z.infer<typeof expenseSchema>) => {
        fetchExpenses(data);
    }
    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label>Filter by amount:</label>
                    <input type="number" step="0.01" {...register("amount", { setValueAs: toOptionalNumber })} />
                </div>
                <div>
                    <label>Filter by payer:</label>
                    <select {...register("payerId", { setValueAs: toOptionalNumber })}>
                        <option value="">-- Choisir --</option>
                        {users.map((user) => (
                            <option key={user.id} value={user.id}>{user.name}</option>
                        ))}
                    </select>
                </div>
                <div>
                    {errors.amount && <span>{errors.amount.message}</span>}
                    {errors.payerId && <span>{errors.payerId.message}</span>}
                </div>
            <button type="submit">Search</button>
            </form>
        </div>
    );
}
