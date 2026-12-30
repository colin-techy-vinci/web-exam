#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/5bd3afc961b77948f9e611574da6ffd3fa1c445e5c97116ca61e9b63afe61b0c/contract';
import startContract from '../../snapshots/5bd3afc961b77948f9e611574da6ffd3fa1c445e5c97116ca61e9b63afe61b0c/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/9a49c15f1cfd5b3ac9a896b6949435700d08a6401455571dfceb4dfcfbf1fe24/contract';
import endContract from '../../snapshots/9a49c15f1cfd5b3ac9a896b6949435700d08a6401455571dfceb4dfcfbf1fe24/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'Category',
        columns: [
          col('color', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addColumn({
        schema: 'public',
        table: 'Expense',
        column: col('categoryId', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
      }),
      this.addUnique({
        schema: 'public',
        table: 'Category',
        constraint: 'Category_name_key',
        columns: ['name'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Expense',
        index: 'Expense_categoryId_idx_15c304f2',
        columns: ['categoryId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Expense',
        foreignKey: {
          name: 'Expense_categoryId_fkey',
          columns: ['categoryId'],
          references: { schema: 'public', table: 'Category', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
