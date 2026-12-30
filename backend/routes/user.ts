import { Router } from "express";
import { db } from "../src/prisma/db.ts";
import type { User } from "../types/Users.ts";


const userRouter = Router();

userRouter.get("/users", async (req, res) => {
    try {
        // Fetch users from the database
        const users = await db.orm.public.User.select("id", "name").all();
        return res.status(200).json(users);
    } catch (error) {
        console.error(error);
        const message = error instanceof Error ? error.message : "Unknown error";
        return res.status(500).json({ error: message });
    }
});

export default userRouter;