import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** UNIX millisecond timestamp. */
export type PublishAtObjectCreate = string | number;

export const publishAtObjectCreateSchema: Schema<PublishAtObjectCreate> = s.of<PublishAtObjectCreate>(
  s.union([s.string(), s.float64()]),
);
