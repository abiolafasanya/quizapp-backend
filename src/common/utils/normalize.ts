import {
  ListQuestionsQuery,
  ListQuestionsOptions,
  SortDir,
} from "../../types/pagination";

export function normalizeListParams(
  q: ListQuestionsQuery
): ListQuestionsOptions {
  const pageNum = Number(q.page ?? 1);
  const limitNum = Number(q.limit ?? 10);
  const orderRaw = (q.order ?? "ASC").toString().toUpperCase();
  const order: SortDir = orderRaw === "DESC" ? "DESC" : "ASC";

  const activeOnly =
    (q.activeOnly ?? "false").toString().toLowerCase() === "true";
  const lean = (q.lean ?? "false").toString().toLowerCase() === "true";

  return {
    page: Number.isFinite(pageNum) && pageNum > 0 ? pageNum : 1,
    limit:
      Number.isFinite(limitNum) && limitNum > 0 ? Math.min(limitNum, 100) : 10, // cap = 100
    order,
    activeOnly,
    lean,
  };
}
