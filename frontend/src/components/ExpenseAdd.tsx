import { useForm } from "react-hook-form";
import type {NewExpense } from "../types/Expense";
import { useState } from "react";
import * as  z  from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { User } from "../types/User";
import type { Category } from "../types/Categories";

interface ExpenseAddProps {
    addExpense: (expense: NewExpense) => void;
    users: User[];
    categories: Category[];
}
const schema = z.object({
  date: z.string(),
  description: z.string().max(200, { message: "Description must be at most 200 characters" }).nullish(),
  payerId: z.number({ message: "Payer is required" }).int().positive({ message: "Payer must be a positive integer" }),
  amount: z.number({ message: "Amount is required" })
         .positive({ message: "Amount must be positive" }),
  categoryId: z.number({ message: "Category is required" }).int().positive(),
})




export function ExpenseAdd({ addExpense, users, categories }: ExpenseAddProps) {
    const {
    register,
    handleSubmit,
    formState: { errors },
    } = useForm({
        resolver: zodResolver(schema),
    });
    const [form , setForm] = useState<boolean>(false);


    const onSubmit = (data: z.infer<typeof schema>) => {
        const newExpense: NewExpense = {
            date: data.date,
            description: data.description || null,
            payerId: data.payerId,
            amount: data.amount,
            categoryId: data.categoryId,
        };
        addExpense(newExpense);
        setForm(false);
    }
    
    const handleAddClick = () => {
        setForm(!form);
    }
        
    return (
        <div>
            <button onClick={handleAddClick}>Add Expense</button>
            {form && (
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div>
                        <label>Date:</label>
                        <input defaultValue={new Date().toISOString().split('T')[0]} type="date" {...register("date")} />
                        {errors.date && <span>{errors.date.message}</span>}
                    </div>
                    <div>
                        <label>Description:</label>
                        <input type="text" {...register("description")} />
                        {errors.description && <span>{errors.description.message}</span>}
                    </div>
                    <div>
                        <label>Payer:</label>
                        <select {...register("payerId", { valueAsNumber: true })}>
                            <option value="">-- Choisir --</option>
                            {users.map((user) => (
                                <option key={user.id} value={user.id}>{user.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label>Amount:</label>
                        <input type="number" step="0.01" {...register("amount", { valueAsNumber: true})} />
                        {errors.amount && <span>{errors.amount.message}</span>}
                    </div>
                    <div>
                        <label>Category:</label>
                        <select {...register("categoryId", { valueAsNumber: true })}>
                            <option value="">-- Choisir --</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>{category.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        {errors.payerId && <span>{errors.payerId.message}</span>}
                        {errors.categoryId && <span>{errors.categoryId.message}</span>}
                    </div>
                    <button type="submit">Submit</button>
                </form>
            )}
        </div>
    );
}