import { Router } from "express";
import { addExpense, getAllExpenses, resetExpenses } from "../services/expenses.ts";
const expenseRouter = Router();

expenseRouter.get("/expenses", async (req, res) => {
    try {
        const expenses = await getAllExpenses();
        return res.status(200).json(expenses);
    } catch (error) {
        console.error(error);
        const message = error instanceof Error ? error.message : "Unknown error";
        return res.status(500).json({ error: message });
    }
});

expenseRouter.post("/expenses", async (req, res) => {
    try {
        const newExpense = req.body;
        await addExpense(newExpense);
        return res.status(201).json(newExpense);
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