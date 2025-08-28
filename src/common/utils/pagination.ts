import type {
  Model,
  ModelStatic,
  FindOptions,
  Includeable,
  Order,
  Attributes,
  FindAttributeOptions,
  WhereOptions,
} from "@sequelize/core";

interface PaginationMeta {
  totalCount: number;
  pageSize: number;
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PaginationResult<T> {
  data: T[];
  meta: PaginationMeta;
}

// Keep your signature shape, mapped to Sequelize terms
type Sort = Order | undefined;
type Select<M extends Model> = FindAttributeOptions<Attributes<M>> | undefined;

interface PaginateOptions<M extends Model> {
  page?: number;
  limit?: number;
  sort?: Sort; // Sequelize Order e.g. [["createdAt", "DESC"]]
  select?: Select<M>; // Sequelize attributes e.g. ["id", "name"]
  populate?: Includeable | Includeable[]; // Sequelize include(s)
  lean?: boolean; // -> raw
  paranoid?: boolean; // include/exclude soft-deleted rows if paranoid models
  findOptions?: Omit<
    FindOptions<Attributes<M>>,
    | "where"
    | "limit"
    | "offset"
    | "order"
    | "attributes"
    | "include"
    | "paranoid"
    | "raw"
  >; // extra options (e.g., subQuery, distinct, etc.)
}

/**
 * Sequelize-friendly paginate using findAndCountAll.
 * - query = Sequelize where
 * - sort   = Sequelize order
 * - select = Sequelize attributes
 * - populate = Sequelize include
 * - lean   -> raw
 */
export async function paginate<M extends Model>(
  model: ModelStatic<M>,
  query: WhereOptions<Attributes<M>> = {},
  opts: PaginateOptions<M> = {}
): Promise<PaginationResult<M | Attributes<M>>> {
  const {
    page = 1,
    limit = 10,
    sort,
    select,
    populate,
    lean = false,
    paranoid = true,
    findOptions,
  } = opts;

  const offset = (page - 1) * limit;

  // When including 1:N associations, distinct avoids over-counting
  const distinctNeeded = !!populate;

  const { rows, count } = await model.findAndCountAll({
    where: query,
    limit,
    offset,
    order: sort,
    attributes: select,
    include: populate as any,
    paranoid,
    raw: lean, // plain objects if true
    nest: lean, // keep nested objects when raw
    distinct: distinctNeeded,
    ...findOptions,
  });

  const totalCount = (() => {
    if (typeof count === "number") return count;
    // Sequelize can return { count, rows } style per-group; sum it if so.
    if (Array.isArray(count)) {
      return (count as Array<any>).reduce(
        (sum, c: any) =>
          sum +
          (typeof c.count === "number" ? c.count : Number(c.count || 0)),
        0
      );
    }
    return 0;
  })();

  const totalPages = Math.max(1, Math.ceil(totalCount / limit));

  return {
    data: rows as unknown as (M | Attributes<M>)[],
    meta: {
      totalCount,
      pageSize: limit,
      currentPage: page,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
}
