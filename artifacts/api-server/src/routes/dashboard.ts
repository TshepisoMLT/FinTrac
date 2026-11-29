import { Router, type IRouter } from "express";
import { and, desc, eq, gte, isNull, lte, sql, sum } from "drizzle-orm";
import { GetDashboardSummaryResponse } from "@workspace/api-zod";
import { db, transactionsTable } from "@workspace/db";
import {
  dateInSouthAfrica,
  findCategory,
  monthKey,
  shiftDate,
  shiftMonth,
  toPublicTransaction,
} from "../lib/fintrak";
import requireAuth from "../middlewares/requireAuth";

const router: IRouter = Router();

router.get("/dashboard/summary", requireAuth, async (req, res): Promise<void> => {
  const userId = req.fintrakUserId!;
  const today = dateInSouthAfrica();
  const periodStart = shiftDate(today, -29);
  const firstMonth = shiftMonth(monthKey(today), -5);
  const trendStart = `${firstMonth}-01`;

  const activeUser = eq(transactionsTable.userId, userId);
  const notDeleted = isNull(transactionsTable.deletedAt);
  const withinTrend = and(
    gte(transactionsTable.transactionDate, trendStart),
    lte(transactionsTable.transactionDate, today),
  );

  const [periodTotals, categoryRows, monthlyRows, recentRows] =
    await Promise.all([
      db
        .select({
          type: transactionsTable.type,
          total: sum(transactionsTable.amount),
        })
        .from(transactionsTable)
        .where(
          and(
            activeUser,
            notDeleted,
            gte(transactionsTable.transactionDate, periodStart),
            lte(transactionsTable.transactionDate, today),
          ),
        )
        .groupBy(transactionsTable.type),
      db
        .select({
          categoryId: transactionsTable.categoryId,
          total: sum(transactionsTable.amount),
        })
        .from(transactionsTable)
        .where(
          and(
            activeUser,
            notDeleted,
            eq(transactionsTable.type, "expense"),
            gte(transactionsTable.transactionDate, periodStart),
            lte(transactionsTable.transactionDate, today),
          ),
        )
        .groupBy(transactionsTable.categoryId),
      db
        .select({
          month: sql<string>`to_char(${transactionsTable.transactionDate}, 'YYYY-MM')`,
          type: transactionsTable.type,
          total: sum(transactionsTable.amount),
        })
        .from(transactionsTable)
        .where(and(activeUser, notDeleted, withinTrend))
        .groupBy(sql`to_char(${transactionsTable.transactionDate}, 'YYYY-MM')`, transactionsTable.type),
      db
        .select()
        .from(transactionsTable)
        .where(and(activeUser, notDeleted))
        .orderBy(desc(transactionsTable.transactionDate), desc(transactionsTable.createdAt))
        .limit(5),
    ]);

  let totalIncome = 0;
  let totalExpenses = 0;
  for (const row of periodTotals) {
    const total = Number(row.total ?? 0);
    if (row.type === "income") totalIncome = total;
    if (row.type === "expense") totalExpenses = total;
  }

  const periodMap = new Map<string, { income: number; expenses: number }>();
  for (let offset = 0; offset < 6; offset += 1) {
    periodMap.set(shiftMonth(monthKey(today), offset - 5), {
      income: 0,
      expenses: 0,
    });
  }
  for (const row of monthlyRows) {
    const bucket = periodMap.get(row.month);
    if (!bucket) continue;
    if (row.type === "income") bucket.income = Number(row.total ?? 0);
    if (row.type === "expense") bucket.expenses = Number(row.total ?? 0);
  }

  const categorySpending = categoryRows
    .map((row) => {
      const category = findCategory(row.categoryId);
      const amount = Number(row.total ?? 0);
      return {
        categoryId: row.categoryId,
        categoryName: category?.name ?? "Other",
        amount,
        share: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0,
      };
    })
    .sort((left, right) => right.amount - left.amount);

  res.json(
    GetDashboardSummaryResponse.parse({
      periodStart,
      periodEnd: today,
      totalIncome,
      totalExpenses,
      netCashflow: totalIncome - totalExpenses,
      spendingPeriods: Array.from(periodMap, ([month, totals]) => ({
        month,
        income: totals.income,
        expenses: totals.expenses,
      })),
      categorySpending,
      recentTransactions: recentRows.map(toPublicTransaction),
    }),
  );
});

export default router;
