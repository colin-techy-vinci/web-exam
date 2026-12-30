import { useForm } from "react-hook-form";
import type {NewExpense } from "../types/Expense";
import { useState } from "react";
import * as  z  from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

interface ExpenseAddProps {
    addExpense: (expense: NewExpense) => void;
}
const schema = z.object({
  date: z.string(),
  description: z.string().max(200, { message: "Description must be at most 200 characters" }).nullish(),
  payer: z.enum(["Alice", "Bob"], { message: "Payer must be either Alice or Bob" }),
  amount: z.number({ message: "Amount is required" })
         .positive({ message: "Amount must be positive" }),
})


export function ExpenseAdd({ addExpense }: ExpenseAddProps) {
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
            payer: data.payer,
            amount: data.amount,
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
                        <input type="date" {...register("date")} />
                        {errors.date && <span>{errors.date.message}</span>}
                    </div>
                    <div>
                        <label>Description:</label>
                        <input type="text" {...register("description")} />
                        {errors.description && <span>{errors.description.message}</span>}
                    </div>
                    <div>
                        <label>Payer:</label>
                        <input type="text" {...register("payer")} />
                        {errors.payer && <span>{errors.payer.message}</span>}
                    </div>
                    <div>
                        <label>Amount:</label>
                        <input type="number" step="0.01" {...register("amount", { valueAsNumber: true})} />
                        {errors.amount && <span>{errors.amount.message}</span>}
                    </div>
                    <button type="submit">Submit</button>
                </form>
            )}
        </div>
    );
}