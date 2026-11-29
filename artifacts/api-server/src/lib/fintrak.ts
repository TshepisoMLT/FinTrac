import type { TransactionRecord } from "@workspace/db";

export const DEFAULT_CATEGORIES = [
  { id: "salary", name: "Salary", type: "income" },
  { id: "other-income", name: "Other income", type: "income" },
  { id: "food-dining", name: "Food & Dining", type: "expense" },
  { id: "transport", name: "Transport", type: "expense" },
  { id: "housing", name: "Housing", type: "expense" },
  { id: "utilities", name: "Utilities", type: "expense" },
  { id: "shopping", name: "Shopping", type: "expense" },
  { id: "entertainment", name: "Entertainment", type: "expense" },
  { id: "health", name: "Health", type: "expense" },
  { id: "education", name: "Education", type: "expense" },
  { id: "subscriptions", name: "Subscriptions", type: "expense" },
  { id: "other", name: "Other", type: "expense" },
] as const;

export type TransactionType = "income" | "expense";
export type Category = (typeof DEFAULT_CATEGORIES)[number];

export function findCategory(categoryId: string): Category | undefined {
  return DEFAULT_CATEGORIES.find((category) => category.id === categoryId);
}

export function toPublicTransaction(row: TransactionRecord) {
  const category = findCategory(row.categoryId);
  return {
    id: row.id,
    description: row.description,
    amount: Number(row.amount),
    type: row.type as TransactionType,
    categoryId: row.categoryId,
    categoryName: category?.name ?? "Other",
    transactionDate: row.transactionDate,
    merchant: row.merchant,
    notes: row.notes,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export function dateInSouthAfrica(instant = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Johannesburg",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(instant);
}

export function shiftDate(dateValue: string, days: number): string {
  const date = new Date(`${dateValue}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function monthKey(dateValue: string): string {
  return dateValue.slice(0, 7);
}

export function shiftMonth(monthValue: string, amount: number): string {
  const [year, month] = monthValue.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1 + amount, 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}
