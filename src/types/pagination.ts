export type SortDir = "ASC" | "DESC";

/**
 * What comes in via Express req.query (all strings).
 */
export interface ListQuestionsQuery {
  page?: string; // e.g. "1"
  limit?: string; // e.g. "10"
  order?: SortDir | string; // allow arbitrary string, we normalize to ASC/DESC
  activeOnly?: "true" | "false" | string;
  lean?: "true" | "false" | string;
}

/**
 * Normalized options your service uses (numbers/booleans).
 */
export interface ListQuestionsOptions {
  page: number; // default 1
  limit: number; // default 10 (cap as you like)
  order: SortDir; // "ASC" | "DESC"
  activeOnly: boolean;
  lean: boolean;
}

/**
 * Optional: service param type (all fields optional).
 */
export type GetAllQuestionsParams = Partial<ListQuestionsOptions>;
