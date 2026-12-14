import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** UNIX millisecond timestamp. */
export type UnpublishAtObjectCreate = string | number;

export const unpublishAtObjectCreateSchema: Schema<UnpublishAtObjectCreate> = s.of<UnpublishAtObjectCreate>(
  s.union([s.string(), s.float64()]),
);
