import { db } from './src/prisma/db.ts';

async function main() {

  await db.orm.public.Category.createAll([
    {name: "Evenements", color: "#FF5733"},
    {name: "Utilite", color: "#33FF57"},
    {name: "Sante", color: "#3357FF"},
    {name: "Education", color: "#FF33A1"},
    {name: "Shopping", color: "#A133FF"},
    {name: "Voyage", color: "#33FFA1"},
    {name: "Transport", color: "#A1FF33"},
    {name: "Miscellaneous", color: "#FFA133"}
  ]);
  await db.orm.public.Expense.where({categoryId: null}).updateAll({categoryId : 1 });
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });