import { createInsertSchema } from "drizzle-zod";
import {
  date,
  index,
  numeric,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { z } from "zod/v4";

export const transactionsTable = pgTable(
  "fintrak_transactions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: text("user_id").notNull(),
    description: text("description").notNull(),
    amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
    type: text("type").notNull(),
    categoryId: text("category_id").notNull(),
    transactionDate: date("transaction_date", { mode: "string" }).notNull(),
    merchant: text("merchant"),
    notes: text("notes"),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index("fintrak_transactions_user_date_idx").on(
      table.userId,
      table.transactionDate,
    ),
    index("fintrak_transactions_user_type_idx").on(table.userId, table.type),
  ],
);

export const insertTransactionSchema = createInsertSchema(transactionsTable, {
  type: z.enum(["income", "expense"]),
}).omit({
  id: true,
  deletedAt: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type TransactionRecord = typeof transactionsTable.$inferSelect;
