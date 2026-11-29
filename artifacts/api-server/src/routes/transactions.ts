import { Router, type IRouter } from "express";
import {
  and,
  count,
  desc,
  eq,
  gte,
  ilike,
  isNull,
  lte,
  or,
} from "drizzle-orm";
import {
  CreateTransactionBody,
  CreateTransactionResponse,
  DeleteTransactionParams,
  ListTransactionsQueryParams,
  ListTransactionsResponse,
  UpdateTransactionBody,
  UpdateTransactionParams,
  UpdateTransactionResponse,
} from "@workspace/api-zod";
import { db, transactionsTable } from "@workspace/db";
import { findCategory, toPublicTransaction } from "../lib/fintrak";
import requireAuth from "../middlewares/requireAuth";

const router: IRouter = Router();

router.get("/transactions", requireAuth, async (req, res): Promise<void> => {
  const fromText = typeof req.query.from === "string" ? req.query.from : undefined;
  const toText = typeof req.query.to === "string" ? req.query.to : undefined;
  const queryInput = {
    page: req.query.page,
    pageSize: req.query.pageSize,
    search: req.query.search,
    type: req.query.type,
    categoryId: req.query.categoryId,
    from: fromText ? new Date(`${fromText}T00:00:00.000Z`) : undefined,
    to: toText ? new Date(`${toText}T00:00:00.000Z`) : undefined,
    minAmount: req.query.minAmount,
    maxAmount: req.query.maxAmount,
  };
  const parsed = ListTransactionsQueryParams.safeParse(queryInput);
  if (!parsed.success) {
    res.status(400).json({ error: "Transaction filters are invalid." });
    return;
  }

  const filters = parsed.data;
  if (
    (filters.from && Number.isNaN(filters.from.getTime())) ||
    (filters.to && Number.isNaN(filters.to.getTime())) ||
    (filters.from && filters.to && filters.from > filters.to) ||
    (filters.minAmount !== undefined &&
      filters.maxAmount !== undefined &&
      filters.minAmount > filters.maxAmount)
  ) {
    res.status(400).json({ error: "Transaction filters are invalid." });
    return;
  }

  const conditions = [
    eq(transactionsTable.userId, req.fintrakUserId!),
    isNull(transactionsTable.deletedAt),
  ];
  if (filters.search?.trim()) {
    const pattern = `%${filters.search.trim()}%`;
    conditions.push(
      or(
        ilike(transactionsTable.description, pattern),
        ilike(transactionsTable.merchant, pattern),
      )!,
    );
  }
  if (filters.type) conditions.push(eq(transactionsTable.type, filters.type));
  if (filters.categoryId) {
    conditions.push(eq(transactionsTable.categoryId, filters.categoryId));
  }
  if (filters.from) {
    conditions.push(
      gte(transactionsTable.transactionDate, filters.from.toISOString().slice(0, 10)),
    );
  }
  if (filters.to) {
    conditions.push(
      lte(transactionsTable.transactionDate, filters.to.toISOString().slice(0, 10)),
    );
  }
  if (filters.minAmount !== undefined) {
    conditions.push(
      gte(transactionsTable.amount, filters.minAmount.toFixed(2)),
    );
  }
  if (filters.maxAmount !== undefined) {
    conditions.push(
      lte(transactionsTable.amount, filters.maxAmount.toFixed(2)),
    );
  }

  const where = and(...conditions);
  const [{ total: totalValue }] = await db
    .select({ total: count() })
    .from(transactionsTable)
    .where(where);
  const total = Number(totalValue ?? 0);
  const offset = (filters.page - 1) * filters.pageSize;
  const rows = await db
    .select()
    .from(transactionsTable)
    .where(where)
    .orderBy(desc(transactionsTable.transactionDate), desc(transactionsTable.createdAt))
    .limit(filters.pageSize)
    .offset(offset);

  res.json(
    ListTransactionsResponse.parse({
      items: rows.map(toPublicTransaction),
      page: filters.page,
      pageSize: filters.pageSize,
      total,
      totalPages: Math.ceil(total / filters.pageSize),
    }),
  );
});

router.post("/transactions", requireAuth, async (req, res): Promise<void> => {
  const parsed = CreateTransactionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Please check the transaction details." });
    return;
  }

  const input = parsed.data;
  const category = findCategory(input.categoryId);
  if (!category || category.type !== input.type) {
    res.status(400).json({ error: "Choose a valid category for this transaction." });
    return;
  }

  const [row] = await db
    .insert(transactionsTable)
    .values({
      userId: req.fintrakUserId!,
      description: input.description.trim(),
      amount: input.amount.toFixed(2),
      type: input.type,
      categoryId: input.categoryId,
      transactionDate: input.transactionDate.toISOString().slice(0, 10),
      merchant: input.merchant?.trim() || null,
      notes: input.notes?.trim() || null,
    })
    .returning();

  res.status(201).json(CreateTransactionResponse.parse(toPublicTransaction(row)));
});

router.patch("/transactions/:id", requireAuth, async (req, res): Promise<void> => {
  const params = UpdateTransactionParams.safeParse({ id: req.params.id });
  if (!params.success) {
    res.status(400).json({ error: "Transaction ID is invalid." });
    return;
  }
  const parsed = UpdateTransactionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Please check the transaction details." });
    return;
  }

  const [existing] = await db
    .select()
    .from(transactionsTable)
    .where(
      and(
        eq(transactionsTable.id, params.data.id),
        eq(transactionsTable.userId, req.fintrakUserId!),
        isNull(transactionsTable.deletedAt),
      ),
    )
    .limit(1);
  if (!existing) {
    res.status(404).json({ error: "Transaction not found." });
    return;
  }

  const input = parsed.data;
  const nextType = input.type ?? existing.type;
  const nextCategoryId = input.categoryId ?? existing.categoryId;
  const category = findCategory(nextCategoryId);
  if (!category || category.type !== nextType) {
    res.status(400).json({ error: "Choose a valid category for this transaction." });
    return;
  }

  const changes: Partial<typeof transactionsTable.$inferInsert> = {
    updatedAt: new Date(),
  };
  if (input.description !== undefined) changes.description = input.description.trim();
  if (input.amount !== undefined) changes.amount = input.amount.toFixed(2);
  if (input.type !== undefined) changes.type = input.type;
  if (input.categoryId !== undefined) changes.categoryId = input.categoryId;
  if (input.transactionDate !== undefined) {
    changes.transactionDate = input.transactionDate.toISOString().slice(0, 10);
  }
  if (input.merchant !== undefined) changes.merchant = input.merchant?.trim() || null;
  if (input.notes !== undefined) changes.notes = input.notes?.trim() || null;

  const [row] = await db
    .update(transactionsTable)
    .set(changes)
    .where(
      and(
        eq(transactionsTable.id, params.data.id),
        eq(transactionsTable.userId, req.fintrakUserId!),
        isNull(transactionsTable.deletedAt),
      ),
    )
    .returning();

  res.json(UpdateTransactionResponse.parse(toPublicTransaction(row)));
});

router.delete("/transactions/:id", requireAuth, async (req, res): Promise<void> => {
  const params = DeleteTransactionParams.safeParse({ id: req.params.id });
  if (!params.success) {
    res.status(400).json({ error: "Transaction ID is invalid." });
    return;
  }

  const [row] = await db
    .update(transactionsTable)
    .set({ deletedAt: new Date(), updatedAt: new Date() })
    .where(
      and(
        eq(transactionsTable.id, params.data.id),
        eq(transactionsTable.userId, req.fintrakUserId!),
        isNull(transactionsTable.deletedAt),
      ),
    )
    .returning({ id: transactionsTable.id });
  if (!row) {
    res.status(404).json({ error: "Transaction not found." });
    return;
  }

  res.sendStatus(204);
});

export default router;
