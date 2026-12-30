import { Router } from "express";
import { addExpense, getAllExpenses, resetExpenses } from "../services/expenses.ts";
import * as z from "zod";
const expenseRouter = Router();

const newExpenseSchema = z.object({
  date: z.iso.date(),
  description: z.string().max(200).nullish(),
  payerId: z.number().int().positive(),
  amount: z.number().positive(),
 categoryId: z.number().int().positive(),
});

const filterSchema = z.object({
  amount: z.coerce.number().min(0).optional(),
  payerId: z.coerce.number().int().positive().optional(),
  categoryId: z.coerce.number().int().positive().optional(),
});

expenseRouter.get("/expenses", async (req, res) => {
    try {
        const parsed = filterSchema.safeParse(req.query);
        if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.message });
        }
        const expenses = await getAllExpenses(parsed.data);
        return res.status(200).json(expenses);
    } catch (error) {
        console.error(error);
        const message = error instanceof Error ? error.message : "Unknown error";
        return res.status(500).json({ error: message });
    }
});

expenseRouter.post("/expenses", async (req, res) => {
    try {
        const parsed = newExpenseSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({ error: parsed.error.message });
        }
        const created = await addExpense(parsed.data);
    
        return res.status(201).json(created);
    } catch (error) {
        console.error(error);
        const message = error instanceof Error ? error.message : "Unknown error";
        return res.status(500).json({ error: message });
    }
});

expenseRouter.post("/expenses/reset", async (req, res) => {
    try {
        const expenses = await resetExpenses();
        return res.status(200).json(expenses);
    } catch (error) {
        console.error(error);
        const message = error instanceof Error ? error.message : "Unknown error";
        return res.status(500).json({ error: message });
    }
});
export default expenseRouter;