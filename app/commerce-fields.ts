import {z} from 'zod';

export const customerCode = z.string().trim().regex(/^\d{10}$/);
export const textId = z.string().trim().min(1).max(100);
export const isoDay = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(value => {
  const d = new Date(value+'T00:00:00Z');
  return Number.isFinite(d.getTime()) && d.toISOString().slice(0,10) === value;
});
export const revision = z.number().int().nonnegative();
export const debtSnapshot = z.object({
  code:customerCode, invoice:textId, dueDate:isoDay,
  outstanding:z.number().int().nonnegative().safe(), note:z.string().trim().max(3000)
});
export type DebtSnapshot = z.infer<typeof debtSnapshot>;
