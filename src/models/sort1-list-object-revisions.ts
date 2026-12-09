import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sort order. Prefix with `-` for descending. */
export const Sort1ListObjectRevisions = {
  CreatedAt: "created_at",
  CreatedAt2: "-created_at",
} as const;
export type Sort1ListObjectRevisions =
  | (typeof Sort1ListObjectRevisions)[keyof typeof Sort1ListObjectRevisions]
  | (string & {});

export const sort1ListObjectRevisionsSchema: EnumSchema<Sort1ListObjectRevisions> =
  s.enumOf<Sort1ListObjectRevisions>(Sort1ListObjectRevisions);
