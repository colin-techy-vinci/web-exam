import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import type { Expense } from "../types/Expenses.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, "../data/expenses.json");
const initialExpensesPath = path.join(__dirname, "../data/expenses.init.json");

export function getAllExpenses(): Expense[] {
    const rawData = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(rawData) as Expense[];
}

export function addExpense(newExpense: Expense): Expense {
    const expenses = getAllExpenses();
    expenses.push(newExpense);
    fs.writeFileSync(filePath, JSON.stringify(expenses, null, 2), "utf-8");
    return newExpense;
}

export function resetExpenses(): Expense[] {
    const initialExpensesJson = fs.readFileSync(initialExpensesPath, "utf-8");
    fs.writeFileSync(filePath, initialExpensesJson, "utf-8");
    return JSON.parse(initialExpensesJson) as Expense[];
}