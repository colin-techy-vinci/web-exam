import { useForm } from "react-hook-form";
import * as  z  from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { User } from "../types/User";
import type { Category } from "../types/Categories";

interface ExpenseSearchProps {
    users: User[];
    fetchExpenses: (filter?: { amount?: number; payerId?: number; categoryId?: number }) => void;
    category: Category[];
}

const expenseSchema = z.object({
    amount: z.number().optional(),
    payerId: z.number().optional(),
    categoryId: z.number().optional(),
});

const toOptionalNumber = (value: string) =>
  value === "" ? undefined : Number(value);

export function ExpenseSearch({ users, fetchExpenses, category }: ExpenseSearchProps) {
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
                    <label>Filter by category:</label>
                    <select {...register("categoryId", { setValueAs: toOptionalNumber })}>
                        <option value="">-- Choisir --</option>
                        {category.map((cat) => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
                </div>
                <div>
                    {errors.amount && <span>{errors.amount.message}</span>}
                    {errors.payerId && <span>{errors.payerId.message}</span>}
                    {errors.categoryId && <span>{errors.categoryId.message}</span>}
                </div>
            <button type="submit">Search</button>
            </form>
        </div>
    );
}
