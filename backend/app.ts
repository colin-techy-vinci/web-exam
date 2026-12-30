import express from 'express';
import logger from 'morgan';
import expenseRouter from './routes/expenses.ts';
import cors from 'cors';
import userRouter from './routes/user.ts';
import categoryRouter from './routes/categories.ts';

const app = express();

app.use(logger('dev'));
app.use(express.json());


app.listen(3000, () => {
  console.log('Server listening on http://localhost:3000');
});

app.use(
  cors({
    origin: ['http://localhost:5173', /\.onrender\.com$/],
  })
);

app.use('/api', expenseRouter)
app.use('/api', userRouter)
app.use('/api', categoryRouter)

export default app;
