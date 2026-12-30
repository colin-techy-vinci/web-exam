
import { db } from "../src/prisma/db.ts";
import Router from 'express';

const categoryRouter = Router();

categoryRouter.get('/categories', async (req, res) => {
  try {
    const categories = await db.orm.public.Category.all();
    return res.status(200).json(categories);
  } catch (error) {
    console.error(error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return res.status(500).json({ error: message });
  }
});

export default categoryRouter;