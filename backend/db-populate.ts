import { db } from './src/prisma/db.ts';

async function main() {
    const users = await db.orm.public.User.createAll([
    {name: "Alice", email: "alice@example.com"},
    {name: "Bob", email: "bob@example.com"}
  ]);

  const expenses = await db.orm.public.Expense.createAll([
    {date: "2025-01-16", description: "Example expense #1 from Alice", payerId: 1, amount: 25.5},
    {date: "2025-01-15", description: "Example expense #2 from Bob", payerId: 2, amount: 35},
    {date: "2025-01-15", description: "Example expense #3 from Alice", payerId: 1, amount: 2.5 }
  ]);
  console.log(expenses);

  
  console.log(users);

  const participants = await db.orm.public.Participations.createAll([
    {expenseId: expenses[0].id, userId: users[0].id},
    {expenseId: expenses[1].id, userId: users[1].id},
    {expenseId: expenses[2].id, userId: users[0].id}
  ]);
  console.log(participants);
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });